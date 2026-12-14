import { z } from 'zod'

import { type NextRequest } from 'next/server'

import { badRequest, created, forbidden, ok, unauthorized } from '@/lib/api/response'
import { writeAudit } from '@/lib/auth/audit'
import { getCurrentUser } from '@/lib/auth/session'
import { canReachStation, reachableStationIds } from '@/lib/auth/station-guard'
import { DEFAULT_WARN_DAYS, documentStatus } from '@/lib/documents/expiry-checker'
import {
  documentTypeExists,
  isOriginalField,
  validityTermField,
  warnDaysField,
} from '@/lib/documents/fields'
import { stationScan } from '@/lib/documents/scan'
import { prisma } from '@/lib/prisma'
import { vi } from '@/messages/vi'

export async function GET(req: NextRequest) {
  const user = await getCurrentUser()
  if (!user) return unauthorized()
  const stationId = req.nextUrl.searchParams.get('stationId')
  if (stationId && !(await canReachStation(user, stationId))) return forbidden()

  const documents = await prisma.stationDocument.findMany({
    where: { stationId: stationId ?? { in: await reachableStationIds(user) } },
    orderBy: { expiryDate: 'asc' },
  })
  return ok(documents)
}

const createDocumentSchema = z.object({
  id: z.string().uuid().optional(),
  stationId: z.string().uuid(),
  docType: z.string().min(1),
  docName: z.string().min(1),
  issuedDate: z.coerce.date().optional(),
  expiryDate: z.coerce.date().optional(),
  validityTerm: validityTermField.optional(),
  warnDays: warnDaysField.optional(),
  isOriginal: isOriginalField.optional(),
  fileFolder: z.string().optional(),
  issuingAuthority: z.string().optional(),
  fileUrl: z.string().optional(),
  notes: z.string().optional(),
})

/**
 * Creates a legal document. Accepts multipart (fields + optional `scanPath` — the
 * signed paper, already uploaded via /api/documents/scan-upload together with the
 * `id` it was issued for) or the original JSON body for API callers without a file.
 */
export async function POST(req: NextRequest) {
  const user = await getCurrentUser()
  if (!user) return unauthorized()
  // Người xem only reads.
  if (user.role === 'viewer') return forbidden()

  let raw: Record<string, unknown>
  let scanPath: string | null = null
  if (req.headers.get('content-type')?.includes('multipart/form-data')) {
    const form = await req.formData().catch(() => null)
    if (!form) return badRequest()
    raw = {}
    for (const key of [
      'id',
      'stationId',
      'docType',
      'docName',
      'issuedDate',
      'expiryDate',
      'validityTerm',
      'warnDays',
      'isOriginal',
      'fileFolder',
      'issuingAuthority',
      'notes',
    ]) {
      const value = form.get(key)
      if (typeof value === 'string' && value.trim() !== '') raw[key] = value
    }
    const path = form.get('scanPath')
    if (typeof path === 'string' && path) scanPath = path
  } else {
    raw = (await req.json().catch(() => null)) as Record<string, unknown>
  }

  const parsed = createDocumentSchema.safeParse(raw)
  if (!parsed.success) return badRequest(undefined, parsed.error.flatten())
  if (!(await canReachStation(user, parsed.data.stationId))) return forbidden()
  if (!(await documentTypeExists(parsed.data.docType))) return badRequest(vi.documents.unknownType)

  if (scanPath) {
    const station = await prisma.station.findUnique({
      where: { id: parsed.data.stationId },
      select: { code: true },
    })
    if (!station || !parsed.data.id || !stationScan(scanPath, station.code, parsed.data.id))
      return badRequest()
  }

  // Không thời hạn has no hết hạn, whatever the form still held.
  const data =
    parsed.data.validityTerm === 'none' ? { ...parsed.data, expiryDate: undefined } : parsed.data
  const status = documentStatus(
    {
      expiryDate: data.expiryDate ?? null,
      validityTerm: data.validityTerm ?? null,
      warnDays: data.warnDays ?? DEFAULT_WARN_DAYS,
    },
    new Date()
  )
  const document = await prisma.stationDocument.create({
    data: { ...data, status, ...(scanPath ? { fileUrl: scanPath } : {}) },
  })

  await writeAudit({
    userId: user.id,
    action: 'document.create',
    entity: 'station_document',
    entityId: document.id,
    metadata: { scan: scanPath !== null },
  })
  return created(document)
}
