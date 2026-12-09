import { Messages } from '@anthropic-ai/sdk/resources/messages'
import { PrismaPg } from '@prisma/adapter-pg'
import 'dotenv/config'
import { writeFileSync } from 'node:fs'

import { classifyPhoto, extractMeter } from '@/lib/ai/extract-meter'
import { extractTankDip } from '@/lib/ai/extract-tank-dip'
import { extractVisitMeter, parseNumericString } from '@/lib/ai/extract-visit'
import { parseVnNumber } from '@/lib/imports/bien-ban'
import { DEFAULT_ANOMALY_CONFIG } from '@/lib/matching/anomaly-detection'
import { resolveReadingScale } from '@/lib/matching/duplicate-check'
import { floorReading } from '@/lib/shifts/opening-reading'
import { downloadPhoto } from '@/lib/storage/photo-storage'

import { PrismaClient } from '../lib/generated/prisma/client'

// Model A/B over human-approved photos (read-only: downloads photos, reads rows, calls
// Claude). Every Claude call is forced to <model> and its usage is billed at list price
// on the ANTHROPIC_API_KEY in .env — that is the client's prod key.
// Usage: AI_MOCK=false [RECENT=1] pnpm tsx scripts/ab-models.ts <task> <model> [runs]
//   task = shift | debt | tank | router. The sample is the same for every model; per-photo
//   lines land in /tmp/ab-<task>-<model>.json. Check RECENT=1 before switching a model.

const [task, model, runsArg] = process.argv.slice(2)
const RUNS = Number(runsArg ?? 2)
const PRICE: Record<string, [number, number]> = {
  'claude-sonnet-4-6': [3, 15],
  'claude-sonnet-5': [2, 10],
  'claude-sonnet-5-5': [2, 10],
  'claude-haiku-5-5': [0.1, 0.5],
}
if (!task || !model || !PRICE[model]) {
  throw new Error('usage: <shift|debt|tank|router> <model> [runs]')
}

const usage = { calls: 0, input: 0, output: 0 }
const orig = Messages.prototype.create
Messages.prototype.create = function (this: Messages, body: never, opts?: never) {
  // Thinking "off" differs per model (Sonnet 5.5 rejects 'disabled'), and the caller
  // chose it for the model it asked for, so re-pick it for the forced one.
  const thinking = {
    thinking: { type: model === 'claude-sonnet-5-5' ? 'between_tools' : 'disabled' },
  }
  const p = orig.call(this, { ...(body as object), model, ...thinking } as never, opts)
  void (p as Promise<{ usage?: { input_tokens: number; output_tokens: number } }>).then(
    (m) => {
      usage.calls++
      usage.input += m.usage?.input_tokens ?? 0
      usage.output += m.usage?.output_tokens ?? 0
    },
    () => {}
  )
  return p
} as typeof orig

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL ?? '' }),
})

type Case = { id: string; path: string; hard: boolean; check: (buf: Buffer) => Promise<string> }

// Half random approved rows, half rows a reviewer corrected (the AI was wrong then).
// Ordering by md5(id) keeps the same photos for every model.
const sample = (sql: string) => prisma.$queryRawUnsafe<Record<string, unknown>[]>(sql)

const n = (v: unknown) => (v == null ? null : Number(v))

// RECENT=1: the newest approved rows instead of a hash sample (photo formats drift).
const RECENT = process.env.RECENT === '1'

async function shiftCases(): Promise<Case[]> {
  const pick = (slot: 'electronic' | 'mechanical', hard: boolean, limit: number) => `
    select r.id, p.storage_path, '${slot}' slot, ${hard} hard,
      r.${slot}_reading truth, r.opening_electronic_reading oe,
      r.mechanical_reading m, r.opening_mechanical_reading om
    from shift_readings r join shift_photos p on p.id = r.${slot}_photo_id
    where r.review_status = 'approved' and p.storage_path is not null and r.${slot}_reading is not null
      and r.original_${slot}_reading is ${hard ? 'not null' : 'null'}
    order by ${RECENT ? 'r.created_at desc' : 'md5(r.id::text)'} limit ${limit}`
  const rows = [
    ...(await sample(pick('electronic', false, 10))),
    ...(await sample(pick('electronic', true, 10))),
    ...(await sample(pick('mechanical', false, 10))),
    ...(await sample(pick('mechanical', true, 10))),
  ]
  return rows.map((r) => ({
    id: `${r.slot}:${r.id}`,
    path: r.storage_path as string,
    hard: r.hard as boolean,
    check: async (buf) => {
      const res = await extractMeter({ imageBuffer: buf })
      let value = parseNumericString(res.reading)
      if (r.slot === 'electronic') {
        const md = n(r.m) != null && n(r.om) != null ? n(r.m)! - n(r.om)! : null
        value = resolveReadingScale(
          res.reading,
          { opening: n(r.oe), mechanicalDelta: md },
          DEFAULT_ANOMALY_CONFIG.maxDeltaLiters,
          DEFAULT_ANOMALY_CONFIG.meterDivergenceTolerance
        ).value
      }
      const ok = floorReading(value) === Math.floor(n(r.truth)!)
      return `${ok ? 'OK' : 'NO'} read=${res.reading} truth=${r.truth}`
    },
  }))
}

async function debtCases(): Promise<Case[]> {
  const pick = (hard: boolean) => `
    select v.id, p.storage_path, ${hard} hard, v.liters_read l, v.unit_price_read u
    from debt_vehicle_visits v join shift_photos p on p.id = v.meter_photo_id
    where v.review_status = 'approved' and p.storage_path is not null and v.liters_read is not null
      and (v.original_liters_read is not null or v.original_unit_price_read is not null) = ${hard}
    order by md5(v.id::text) limit 25`
  const rows = [...(await sample(pick(false))), ...(await sample(pick(true)))]
  return rows.map((r) => ({
    id: r.id as string,
    path: r.storage_path as string,
    hard: r.hard as boolean,
    check: async (buf) => {
      const res = await extractVisitMeter({ imageBuffer: buf })
      const ok =
        res.litersResolved != null &&
        Math.abs(Number(res.litersResolved) - n(r.l)!) < 0.005 &&
        Number(res.unitPrice) === n(r.u)
      return `${ok ? 'OK' : 'NO'} read=${res.litersResolved}x${res.unitPrice} truth=${r.l}x${r.u}`
    },
  }))
}

async function tankCases(): Promise<Case[]> {
  const pick = (hard: boolean) => `
    select t.id, p.storage_path, ${hard} hard, t.dip_value d
    from tank_dip_records t join shift_photos p on p.id = t.photo_id
    where t.review_status = 'approved' and p.storage_path is not null and t.dip_value is not null
      and t.original_dip_value is ${hard ? 'not null' : 'null'}
    order by ${RECENT ? 't.created_at desc' : 'md5(t.id::text)'} limit ${RECENT ? 20 : 10}`
  const rows = [...(await sample(pick(false))), ...(await sample(pick(true)))]
  return rows.map((r) => ({
    id: r.id as string,
    path: r.storage_path as string,
    hard: r.hard as boolean,
    check: async (buf) => {
      const res = await extractTankDip({ imageBuffer: buf })
      const ok = parseVnNumber(res.dipValue) === n(r.d)
      return `${ok ? 'OK' : 'NO'} read=${res.dipValue} truth=${r.d}`
    },
  }))
}

// Router: does the photo get sent to the right reader? Truth = the approved record it
// feeds. label_only is fine for mechanical (the fallback tries the mechanical reader first).
async function routerCases(): Promise<Case[]> {
  const pick = (sql: string, expect: string[]) =>
    sample(`${sql} order by md5(p.id::text) limit 20`).then((rows) =>
      rows.map((r) => ({ id: String(r.id), storage_path: String(r.storage_path), expect }))
    )
  const ok = `p.storage_path is not null`
  const rows = [
    ...(await pick(
      `select p.id, p.storage_path from shift_readings r join shift_photos p on p.id = r.electronic_photo_id where r.review_status = 'approved' and ${ok}`,
      ['electronic_meter']
    )),
    ...(await pick(
      `select p.id, p.storage_path from shift_readings r join shift_photos p on p.id = r.mechanical_photo_id where r.review_status = 'approved' and ${ok}`,
      ['mechanical_meter', 'label_only']
    )),
    ...(await pick(
      `select p.id, p.storage_path from tank_dip_records t join shift_photos p on p.id = t.photo_id where t.review_status = 'approved' and ${ok}`,
      ['tank_dip']
    )),
    ...(await pick(
      `select p.id, p.storage_path from debt_vehicle_visits v join shift_photos p on p.id = v.meter_photo_id where v.review_status = 'approved' and ${ok}`,
      ['debt_meter']
    )),
    ...(await pick(
      `select p.id, p.storage_path from debt_vehicle_visits v join shift_photos p on p.id = v.vehicle_photo_id where v.review_status = 'approved' and ${ok}`,
      ['vehicle']
    )),
  ]
  return rows.map((r) => ({
    id: `${r.expect[0]}:${r.id}`,
    path: r.storage_path as string,
    hard: false,
    check: async (buf) => {
      const res = await classifyPhoto(buf)
      return `${r.expect.includes(res.image_type) ? 'OK' : 'NO'} got=${res.image_type} want=${r.expect[0]}`
    },
  }))
}

async function main() {
  const cases = await { shift: shiftCases, debt: debtCases, tank: tankCases, router: routerCases }[
    task!
  ]!()
  const jobs = Array.from({ length: RUNS }, (_, run) => cases.map((c) => ({ c, run }))).flat()
  const out: { id: string; hard: boolean; run: number; line: string }[] = []
  const buffers = new Map<string, Promise<Buffer>>()
  let next = 0
  const worker = async () => {
    while (next < jobs.length) {
      const { c, run } = jobs[next++]!
      if (!buffers.has(c.path)) buffers.set(c.path, downloadPhoto(c.path))
      const line = await c
        .check(await buffers.get(c.path)!)
        .catch((e: Error) => `NO error=${e.message.slice(0, 80)}`)
      out.push({ id: c.id, hard: c.hard, run, line })
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker))
  await new Promise((r) => setTimeout(r, 500)) // let the last usage callbacks land

  const score = (hard: boolean) => {
    const rows = out.filter((o) => o.hard === hard)
    return `${rows.filter((o) => o.line.startsWith('OK')).length}/${rows.length}`
  }
  const [pin, pout] = PRICE[model!]!
  const cost = (usage.input * pin + usage.output * pout) / 1e6
  const summary = {
    task,
    model,
    random: score(false),
    corrected: score(true),
    calls: usage.calls,
    inputTokens: usage.input,
    outputTokens: usage.output,
    costUsd: +cost.toFixed(4),
    costPerPhotoUsd: +(cost / jobs.length).toFixed(5),
  }
  writeFileSync(`/tmp/ab-${task}-${model}.json`, JSON.stringify({ summary, out }, null, 1))
  console.log(JSON.stringify(summary))
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
