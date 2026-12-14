import { DocumentForm } from '@/components/documents/document-form'
import { DocumentTypesDialog } from '@/components/documents/document-types-dialog'
import { DocumentsNote } from '@/components/documents/documents-note'
import { type DocumentRow, DocumentsTable } from '@/components/documents/documents-table'
import { loadStationBySlug, requireStationAccess } from '@/lib/auth/station-guard'
import { documentStatus } from '@/lib/documents/expiry-checker'
import { formatDate } from '@/lib/format'
import { prisma } from '@/lib/prisma'
import { REVIEW_URL_TTL_SECONDS, signedUrlsForPaths } from '@/lib/storage/photo-storage'

const isoDay = (d: Date | null) => d?.toISOString().slice(0, 10) ?? null

export default async function StationDocumentsPage({
  params,
}: {
  params: Promise<{ code: string }>
}) {
  const { code } = await params
  const { id } = await loadStationBySlug(code)
  const user = await requireStationAccess(id)
  const [station, documents, types, usage] = await Promise.all([
    prisma.station.findUnique({ where: { id }, select: { documentsNote: true } }),
    prisma.stationDocument.findMany({
      where: { stationId: id },
      orderBy: { expiryDate: 'asc' },
    }),
    prisma.documentType.findMany({ orderBy: { createdAt: 'asc' } }),
    user.role === 'admin'
      ? prisma.stationDocument.groupBy({ by: ['docType'], _count: { _all: true } })
      : [],
  ])

  // fileUrl holds a storage path; one bulk call signs every scan link.
  const scanUrlByPath = await signedUrlsForPaths(
    documents.map((d) => d.fileUrl),
    REVIEW_URL_TTL_SECONDS
  )

  const typeOptions = types.map((t) => ({ id: t.id, label: t.label }))
  const labelOf = new Map(types.map((t) => [t.id, t.label]))
  const now = new Date()
  const rows: DocumentRow[] = documents.map((d) => ({
    form: {
      id: d.id,
      docType: d.docType,
      docName: d.docName,
      issuedDate: isoDay(d.issuedDate),
      expiryDate: isoDay(d.expiryDate),
      validityTerm: d.validityTerm,
      warnDays: d.warnDays,
      isOriginal: d.isOriginal,
      fileFolder: d.fileFolder,
      issuingAuthority: d.issuingAuthority,
      notes: d.notes,
    },
    typeLabel: labelOf.get(d.docType) ?? d.docType,
    issuedLabel: formatDate(d.issuedDate),
    expiryLabel: formatDate(d.expiryDate),
    scanUrl: (d.fileUrl && scanUrlByPath.get(d.fileUrl)) || null,
    // Live, not the stored snapshot: Sắp hết hạn arrives with the calendar.
    status: documentStatus(d, now),
  }))
  // Company-wide: a loại in use at any trạm can't be dropped.
  const usedBy = new Map(usage.map((u) => [u.docType, u._count._all]))

  return (
    <div className="space-y-3">
      {user.role !== 'viewer' && (
        <div className="flex justify-end gap-2">
          {user.role === 'admin' && (
            <DocumentTypesDialog
              types={types.map((t) => ({ id: t.id, label: t.label, used: usedBy.get(t.id) ?? 0 }))}
            />
          )}
          <DocumentForm stationId={id} types={typeOptions} />
        </div>
      )}

      {/* The admin's requirement bar — what must be on file at this station. */}
      <DocumentsNote
        stationId={id}
        note={station?.documentsNote ?? null}
        canEdit={user.role === 'admin'}
      />

      <DocumentsTable stationId={id} documents={rows} types={typeOptions} role={user.role} />
    </div>
  )
}
