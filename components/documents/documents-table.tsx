'use client'

import { Search } from 'lucide-react'

import { useMemo, useState } from 'react'

import {
  DocumentDelete,
  DocumentForm,
  type DocumentFormValue,
  type DocumentTypeOption,
} from '@/components/documents/document-form'
import { ExpiryBadge } from '@/components/documents/expiry-badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { type AppRole } from '@/lib/auth/permissions'
import { type DocStatus, VALIDITY_TERMS } from '@/lib/documents/expiry-checker'
import { vi } from '@/messages/vi'

/** One giấy tờ as the list prints it; `form` is what its Sửa dialog opens with. */
export type DocumentRow = {
  form: DocumentFormValue
  typeLabel: string
  issuedLabel: string
  expiryLabel: string
  scanUrl: string | null
  status: DocStatus
}

const ALL = 'all'
const UNSET = 'unset'
const STATUSES: DocStatus[] = ['valid', 'expiring_soon', 'expired', 'no_expiry']

type Filter = { q: string; type: string; status: string; term: string; original: string }
const NO_FILTER: Filter = { q: '', type: ALL, status: ALL, term: ALL, original: ALL }

const originalKey = (v: boolean | null) => (v === null ? UNSET : v ? 'yes' : 'no')
const originalLabel = (v: boolean | null) =>
  v === null ? vi.documents.originalUnknown : v ? vi.documents.originalYes : vi.documents.originalNo

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: [string, string][]
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={label} className="w-auto min-w-36">
        <span className="text-muted-foreground">{label}:</span>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL}>{vi.common.filterAll}</SelectItem>
        {options.map(([v, l]) => (
          <SelectItem key={v} value={v}>
            {l}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

/** The Giấy tờ pháp lý list of a trạm, and the bộ lọc that narrows it. */
export function DocumentsTable({
  stationId,
  documents,
  types,
  role,
}: {
  stationId: string
  documents: DocumentRow[]
  types: DocumentTypeOption[]
  role: AppRole
}) {
  const [filter, setFilter] = useState(NO_FILTER)
  const set = (patch: Partial<Filter>) => setFilter((f) => ({ ...f, ...patch }))

  const shown = useMemo(() => {
    const q = filter.q.trim().toLocaleLowerCase('vi')
    return documents.filter(
      (d) =>
        (!q ||
          [d.form.docName, d.form.notes, d.form.fileFolder].some((s) =>
            s?.toLocaleLowerCase('vi').includes(q)
          )) &&
        (filter.type === ALL || d.form.docType === filter.type) &&
        (filter.status === ALL || d.status === filter.status) &&
        (filter.term === ALL || (d.form.validityTerm ?? UNSET) === filter.term) &&
        (filter.original === ALL || originalKey(d.form.isOriginal) === filter.original)
    )
  }, [documents, filter])

  const filtered = JSON.stringify(filter) !== JSON.stringify(NO_FILTER)

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative w-full sm:w-72">
          <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2" />
          <Input
            type="search"
            value={filter.q}
            onChange={(e) => set({ q: e.target.value })}
            placeholder={vi.documents.searchPlaceholder}
            aria-label={vi.documents.searchPlaceholder}
            className="pl-8"
          />
        </div>
        <FilterSelect
          label={vi.documents.type}
          value={filter.type}
          onChange={(type) => set({ type })}
          options={types.map((t) => [t.id, t.label])}
        />
        <FilterSelect
          label={vi.shifts.status}
          value={filter.status}
          onChange={(status) => set({ status })}
          options={STATUSES.map((s) => [s, vi.docStatus[s]])}
        />
        <FilterSelect
          label={vi.documents.term}
          value={filter.term}
          onChange={(term) => set({ term })}
          options={[
            ...VALIDITY_TERMS.map((t): [string, string] => [t, vi.validityTerm[t]]),
            [UNSET, vi.documents.termUnset],
          ]}
        />
        <FilterSelect
          label={vi.documents.original}
          value={filter.original}
          onChange={(original) => set({ original })}
          options={[
            ['yes', vi.documents.originalYes],
            ['no', vi.documents.originalNo],
            [UNSET, vi.documents.originalUnknown],
          ]}
        />
        {filtered && (
          <Button type="button" size="sm" variant="ghost" onClick={() => setFilter(NO_FILTER)}>
            {vi.common.clearFilter}
          </Button>
        )}
        <span className="text-muted-foreground ml-auto text-sm">
          {vi.documents.count(shown.length, documents.length)}
        </span>
      </div>

      {documents.length === 0 ? (
        <p className="text-muted-foreground text-sm">{vi.documents.empty}</p>
      ) : shown.length === 0 ? (
        <p className="text-muted-foreground text-sm">{vi.documents.emptyFiltered}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-muted-foreground border-b text-left">
                <th className="p-2">{vi.documents.name}</th>
                <th className="p-2">{vi.documents.type}</th>
                <th className="p-2">{vi.documents.term}</th>
                <th className="p-2 whitespace-nowrap">{vi.documents.signedDate}</th>
                <th className="p-2 whitespace-nowrap">{vi.documents.expiry}</th>
                <th className="p-2 text-right">{vi.documents.warnDays}</th>
                <th className="p-2">{vi.documents.original}</th>
                <th className="p-2">{vi.documents.folder}</th>
                <th className="p-2">{vi.documents.notes}</th>
                <th className="p-2">{vi.documents.scan}</th>
                <th className="p-2">{vi.shifts.status}</th>
                {role !== 'viewer' && <th className="p-2">{vi.common.actions}</th>}
              </tr>
            </thead>
            <tbody>
              {shown.map((d) => (
                <tr key={d.form.id} className="border-b align-top">
                  <td className="p-2">{d.form.docName}</td>
                  <td className="p-2">{d.typeLabel}</td>
                  <td className="p-2 whitespace-nowrap">
                    {d.form.validityTerm
                      ? vi.validityTerm[d.form.validityTerm as keyof typeof vi.validityTerm]
                      : '—'}
                  </td>
                  <td className="p-2 whitespace-nowrap">{d.issuedLabel || '—'}</td>
                  <td className="p-2 whitespace-nowrap">{d.expiryLabel || '—'}</td>
                  <td className="p-2 text-right font-mono">
                    {d.form.validityTerm === 'none' ? '—' : d.form.warnDays}
                  </td>
                  <td className="p-2 whitespace-nowrap">{originalLabel(d.form.isOriginal)}</td>
                  <td className="p-2">{d.form.fileFolder || '—'}</td>
                  <td className="max-w-64 p-2 whitespace-pre-line">{d.form.notes || '—'}</td>
                  <td className="p-2">
                    {d.scanUrl ? (
                      <a
                        href={d.scanUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary underline underline-offset-2"
                      >
                        {vi.documents.view}
                      </a>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="p-2">
                    <ExpiryBadge status={d.status} />
                  </td>
                  {role !== 'viewer' && (
                    <td className="p-2">
                      <div className="flex">
                        {role === 'admin' && (
                          <DocumentForm stationId={stationId} types={types} document={d.form} />
                        )}
                        <DocumentDelete id={d.form.id} />
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
