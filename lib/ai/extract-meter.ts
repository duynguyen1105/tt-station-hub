import { callClaudeVision, parseJsonFromText } from '@/lib/ai/claude-vision'
import { prepareImageCropsForAI, prepareImageForAI } from '@/lib/ai/image-prep'
import { isAiMockEnabled, lookupMockExtraction, mockDelay } from '@/lib/ai/mock'
import { ELECTRONIC_PROMPT, MECHANICAL_PROMPT, ROUTER_MODEL, ROUTER_PROMPT } from '@/lib/ai/prompts'
import {
  type ElectronicResult,
  type ExtractMeterResult,
  type MechanicalResult,
  type RouterResult,
  electronicSchema,
  mechanicalSchema,
  routerSchema,
} from '@/lib/ai/types'

type ExtractMeterInput = {
  imageBuffer?: Buffer | Uint8Array
  // Identifies which sample fixture to return when AI_MOCK is enabled.
  mockKey?: string
  // Pre-computed router result — lets a caller that already classified the photo
  // reuse it here instead of paying for a second router call.
  router?: RouterResult
}

function normalizeElectronic(result: ElectronicResult, router: RouterResult): ExtractMeterResult {
  return {
    // 'mechanical' arriving here is a contradictory escape (the two readers
    // pointed at each other) — park as 'unclear' for a human, never mislabel.
    meterType: result.meter_type === 'mechanical' ? 'unclear' : result.meter_type,
    reading: result.reading,
    stationLabel: result.station_label ?? null,
    dispenserLabel: result.dispenser_label ?? null,
    fuelType: result.fuel_type ?? null,
    readingConfidence: result.confidence.reading,
    labelsConfidence: result.confidence.labels,
    hasUnreadableDigits: false,
    notes: result.notes,
    raw: { router, extraction: result },
  }
}

function normalizeMechanical(result: MechanicalResult, router: RouterResult): ExtractMeterResult {
  // A hedging reader ("unclear") that still produced digits yields to a router
  // that positively classified the photo as a mechanical meter: the number
  // lands in the right slot and the low confidence flags it for human review —
  // better than parking the photo unmatched (the tiny-window TRỤ 3 case).
  const routerSaysMechanical = router.image_type === 'mechanical_meter'
  const trustDespiteHedge = routerSaysMechanical && result.reading !== null
  return {
    meterType:
      // A contradictory escape ('electronic' arriving here means the two readers
      // pointed at each other) parks as 'unclear' for a human — never mislabel.
      result.meter_type === 'electronic'
        ? 'unclear'
        : result.meter_type === 'unclear' && !trustDespiteHedge
          ? 'unclear'
          : 'mechanical',
    reading: result.reading,
    stationLabel: result.station_label ?? null,
    dispenserLabel: result.dispenser_label ?? null,
    fuelType: result.fuel_type ?? null,
    readingConfidence: result.confidence.reading,
    labelsConfidence: result.confidence.labels,
    hasUnreadableDigits: result.has_unreadable_digits,
    notes: result.notes,
    raw: { router, extraction: result },
  }
}

function emptyResult(
  meterType: ExtractMeterResult['meterType'],
  router: RouterResult
): ExtractMeterResult {
  return {
    meterType,
    reading: null,
    stationLabel: null,
    dispenserLabel: null,
    fuelType: null,
    readingConfidence: null,
    labelsConfidence: router.confidence,
    hasUnreadableDigits: false,
    notes: router.notes,
    raw: { router },
  }
}

/**
 * Shift-closing extraction pipeline: classify the photo, then read the meter
 * with the matching prompt. In AI_MOCK mode it returns a fixture instead of
 * calling the API.
 */
export async function extractMeter(input: ExtractMeterInput): Promise<ExtractMeterResult> {
  if (isAiMockEnabled()) {
    await mockDelay()
    return lookupMockExtraction(input.mockKey)
  }

  if (!input.imageBuffer) {
    throw new Error('extractMeter requires an imageBuffer when AI_MOCK is off')
  }

  const image = await prepareImageForAI(input.imageBuffer)

  const router =
    input.router ??
    routerSchema.parse(
      parseJsonFromText(
        await callClaudeVision({ prompt: ROUTER_PROMPT, images: [image], model: ROUTER_MODEL })
      )
    )

  if (router.image_type === 'electronic_meter') {
    const text = await callClaudeVision({ prompt: ELECTRONIC_PROMPT, images: [image] })
    const elec = electronicSchema.parse(parseJsonFromText(text))
    if (elec.meter_type !== 'mechanical') return normalizeElectronic(elec, router)
    // The reader escaped: the router misclassified a mechanical rolling-digit
    // counter as electronic (the 24/08 "cơ vào slot điện tử" bug). Re-read with
    // the mechanical prompt so the number lands in the mechanical slot with the
    // wheel semantics (mid-roll rule, "?" digits). One hop only — a mechanical
    // read never bounces back.
    const mechText = await callClaudeVision({ prompt: MECHANICAL_PROMPT, images: [image] })
    return normalizeMechanical(mechanicalSchema.parse(parseJsonFromText(mechText)), router)
  }

  if (router.image_type === 'mechanical_meter') {
    const text = await callClaudeVision({ prompt: MECHANICAL_PROMPT, images: [image] })
    const mech = mechanicalSchema.parse(parseJsonFromText(text))
    if (mech.meter_type !== 'electronic') return normalizeMechanical(mech, router)
    // Symmetric escape: an electronic display forced through the mechanical
    // reader — re-read with the electronic prompt.
    const elecText = await callClaudeVision({ prompt: ELECTRONIC_PROMPT, images: [image] })
    return normalizeElectronic(electronicSchema.parse(parseJsonFromText(elecText)), router)
  }

  // The router saw only the plate ('label_only') — a recurring blind spot when
  // the label dominates the frame and the counter is small or cropped. DECIDING
  // is harder than READING: each reader is told exactly what to look for and
  // self-reports 'unclear' when the meter truly isn't there. So before giving
  // up, offer the photo to the mechanical reader and then the electronic one,
  // accepting the first confident reading.
  if (router.image_type === 'label_only') {
    const mech = await callClaudeVision({ prompt: MECHANICAL_PROMPT, images: [image] })
      .then((text) => mechanicalSchema.parse(parseJsonFromText(text)))
      .catch(() => null)
    if (mech && mech.meter_type === 'mechanical' && mech.reading) {
      return normalizeMechanical(mech, router)
    }
    const elec = await callClaudeVision({ prompt: ELECTRONIC_PROMPT, images: [image] })
      .then((text) => electronicSchema.parse(parseJsonFromText(text)))
      .catch(() => null)
    if (elec && elec.meter_type !== 'unclear' && elec.meter_type !== 'mechanical' && elec.reading) {
      return normalizeElectronic(elec, router)
    }

    // Zoom retry: a tiny counter at the frame's edge can be unreadable once the
    // full photo is squeezed to 1568px (the DAKNONG1 TRỤ 3 case — the window sat
    // at the very top, above the plate). Re-read top/bottom half crops, where
    // the strip gets the whole pixel budget.
    if (input.imageBuffer) {
      for (const crop of await prepareImageCropsForAI(input.imageBuffer)) {
        const cropMech = await callClaudeVision({ prompt: MECHANICAL_PROMPT, images: [crop] })
          .then((text) => mechanicalSchema.parse(parseJsonFromText(text)))
          .catch(() => null)
        if (cropMech && cropMech.meter_type === 'mechanical' && cropMech.reading) {
          return normalizeMechanical(cropMech, router)
        }
      }
    }
  }

  // Not a shift-closing meter (debt meter, vehicle, or unrelated).
  return emptyResult(router.image_type === 'not_relevant' ? 'not_a_meter' : 'unclear', router)
}

/**
 * Router-only classification returning the full result — used to route an incoming
 * photo (shift vs debt vs inventory) before extraction, then reused by extractMeter.
 */
export async function classifyPhoto(imageBuffer: Buffer | Uint8Array): Promise<RouterResult> {
  if (isAiMockEnabled()) {
    await mockDelay()
    return { image_type: 'debt_meter', confidence: 80, notes: 'mock' }
  }
  const image = await prepareImageForAI(imageBuffer)
  // No tight token cap: on a 3-line green display the router works the TIỀN = LÍT ×
  // ĐƠN GIÁ check out in prose before its JSON, and at 300 tokens it never reached
  // the JSON — every retry failed and a debt pump photo was parked unpaired.
  const text = await callClaudeVision({
    prompt: ROUTER_PROMPT,
    images: [image],
    model: ROUTER_MODEL,
  })
  return routerSchema.parse(parseJsonFromText(text))
}

/** Router-only classification returning just the image_type. */
export async function classifyImageType(
  imageBuffer: Buffer | Uint8Array
): Promise<RouterResult['image_type']> {
  return (await classifyPhoto(imageBuffer)).image_type
}
