import { z } from 'zod'

import { VALIDITY_TERMS } from '@/lib/documents/expiry-checker'
import { prisma } from '@/lib/prisma'

// The giấy tờ form posts these as multipart text; the create and edit routes share them.
export const validityTermField = z.enum(VALIDITY_TERMS)
export const warnDaysField = z.coerce.number().int().min(0).max(3650)
export const isOriginalField = z.enum(['yes', 'no']).transform((v) => v === 'yes')
export const typeLabelSchema = z.object({ label: z.string().trim().min(1) })

/** Whether `id` is a loại giấy tờ on the quản trị viên's list. */
export async function documentTypeExists(id: string): Promise<boolean> {
  return (await prisma.documentType.count({ where: { id } })) > 0
}
