import { type NextRequest } from 'next/server'

import { badRequest, forbidden, notFound, ok, unauthorized } from '@/lib/api/response'
import { writeAudit } from '@/lib/auth/audit'
import { getCurrentUser } from '@/lib/auth/session'
import { typeLabelSchema } from '@/lib/documents/fields'
import { prisma } from '@/lib/prisma'
import { vi } from '@/messages/vi'

type Context = { params: Promise<{ id: string }> }

/** Renames a loại giấy tờ; every giấy tờ filed under it reads the new name. */
export async function PATCH(req: NextRequest, { params }: Context) {
  const user = await getCurrentUser()
  if (!user) return unauthorized()
  if (user.role !== 'admin') return forbidden()
  const { id } = await params
  const old = await prisma.documentType.findUnique({ where: { id } })
  if (!old) return notFound()
  const parsed = typeLabelSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return badRequest(vi.documents.typeMissing)
  const { label } = parsed.data
  const clash = await prisma.documentType.findUnique({ where: { label } })
  if (clash && clash.id !== id) return badRequest(vi.documents.typeDuplicate)
  const type = await prisma.documentType.update({ where: { id }, data: { label } })
  await writeAudit({
    userId: user.id,
    action: 'document_type.update',
    entity: 'document_type',
    entityId: id,
    metadata: { from: old.label, to: label },
  })
  return ok(type)
}

/** Removes a loại no giấy tờ is filed under; one still in use stays. */
export async function DELETE(_req: NextRequest, { params }: Context) {
  const user = await getCurrentUser()
  if (!user) return unauthorized()
  if (user.role !== 'admin') return forbidden()
  const { id } = await params
  const old = await prisma.documentType.findUnique({ where: { id } })
  if (!old) return notFound()
  if (await prisma.stationDocument.count({ where: { docType: id } }))
    return badRequest(vi.documents.typeStillUsed)
  await prisma.documentType.delete({ where: { id } })
  await writeAudit({
    userId: user.id,
    action: 'document_type.delete',
    entity: 'document_type',
    entityId: id,
    metadata: { label: old.label },
  })
  return ok({ id })
}
