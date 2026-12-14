import { type NextRequest } from 'next/server'

import { badRequest, created, forbidden, unauthorized } from '@/lib/api/response'
import { writeAudit } from '@/lib/auth/audit'
import { getCurrentUser } from '@/lib/auth/session'
import { typeLabelSchema } from '@/lib/documents/fields'
import { prisma } from '@/lib/prisma'
import { vi } from '@/messages/vi'

/** Adds a loại giấy tờ to the list. Quản trị viên only. */
export async function POST(req: NextRequest) {
  const user = await getCurrentUser()
  if (!user) return unauthorized()
  if (user.role !== 'admin') return forbidden()
  const parsed = typeLabelSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return badRequest(vi.documents.typeMissing)
  const { label } = parsed.data
  if (await prisma.documentType.findUnique({ where: { label } }))
    return badRequest(vi.documents.typeDuplicate)
  const type = await prisma.documentType.create({ data: { label } })
  await writeAudit({
    userId: user.id,
    action: 'document_type.create',
    entity: 'document_type',
    entityId: type.id,
    metadata: { label },
  })
  return created(type)
}
