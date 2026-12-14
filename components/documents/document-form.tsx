'use client'

import { toast } from 'sonner'

import { useRef, useState } from 'react'

import { useRouter } from 'next/navigation'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { useSaveAction } from '@/hooks/use-save-action'
import { DEFAULT_WARN_DAYS, VALIDITY_TERMS, expiryForTerm } from '@/lib/documents/expiry-checker'
import { putFile } from '@/lib/storage/put-file'
import { vi } from '@/messages/vi'

export type DocumentTypeOption = { id: string; label: string }

// Radix Select has no empty-string item, so "not stated" travels as this and is
// posted blank.
const UNSET = 'unset'

/** The giấy tờ as the edit dialog opens it: ngày as 'YYYY-MM-DD'. */
export type DocumentFormValue = {
  id: string
  docType: string
  docName: string
  issuedDate: string | null
  expiryDate: string | null
  validityTerm: string | null
  warnDays: number
  isOriginal: boolean | null
  fileFolder: string | null
  issuingAuthority: string | null
  notes: string | null
}

export function DocumentForm({
  stationId,
  types,
  document,
}: {
  stationId: string
  types: DocumentTypeOption[]
  document?: DocumentFormValue
}) {
  const router = useRouter()
  const scanRef = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [docType, setDocType] = useState(document?.docType ?? types[0]?.id ?? '')
  const [docName, setDocName] = useState(document?.docName ?? '')
  const [issuedDate, setIssuedDate] = useState(document?.issuedDate ?? '')
  const [expiryDate, setExpiryDate] = useState(document?.expiryDate ?? '')
  const [term, setTerm] = useState(document?.validityTerm ?? UNSET)
  const [warnDays, setWarnDays] = useState(String(document?.warnDays ?? DEFAULT_WARN_DAYS))
  const [original, setOriginal] = useState(
    document?.isOriginal == null ? UNSET : document.isOriginal ? 'yes' : 'no'
  )
  const [fileFolder, setFileFolder] = useState(document?.fileFolder ?? '')
  const [issuingAuthority, setIssuingAuthority] = useState(document?.issuingAuthority ?? '')
  const [notes, setNotes] = useState(document?.notes ?? '')

  // A thời hạn in years fills Hết hạn from Ngày ký (still editable after); Không
  // thời hạn empties it. Changing either input re-fills it.
  function changeTerm(next: string) {
    setTerm(next)
    if (next === 'none') setExpiryDate('')
    else setExpiryDate((current) => expiryForTerm(issuedDate, next) ?? current)
  }
  function changeIssued(next: string) {
    setIssuedDate(next)
    setExpiryDate((current) => expiryForTerm(next, term) ?? current)
  }

  async function submit() {
    if (!docName.trim()) {
      toast.error(vi.documents.missingName)
      return
    }
    if (!/^\d{1,4}$/.test(warnDays.trim())) {
      toast.error(vi.documents.warnDaysInvalid)
      return
    }
    setBusy(true)
    const form = new FormData()
    form.set('stationId', stationId)
    form.set('docType', docType)
    form.set('docName', docName)
    form.set('warnDays', warnDays.trim())
    // Blank on an edit clears the field; on a new giấy tờ it is simply not sent.
    const optional = {
      issuedDate,
      expiryDate: term === 'none' ? '' : expiryDate,
      validityTerm: term === UNSET ? '' : term,
      isOriginal: original === UNSET ? '' : original,
      fileFolder,
      issuingAuthority,
      notes,
    }
    for (const [key, value] of Object.entries(optional)) if (document || value) form.set(key, value)

    let res: Response
    try {
      const scan = scanRef.current?.files?.[0]
      if (scan) {
        // The scan goes straight to storage: a scanned PDF easily exceeds Vercel's
        // 4.5 MB request cap, which fails before our API even runs.
        const slot = await fetch('/api/documents/scan-upload', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ stationId, documentId: document?.id, contentType: scan.type }),
        })
        if (!slot.ok) throw new Error((await slot.json().catch(() => null))?.error)
        const { data } = (await slot.json()) as {
          data: { id: string; path: string; uploadUrl: string }
        }
        await putFile(data.uploadUrl, scan)
        form.set('scanPath', data.path)
        if (!document) form.set('id', data.id)
      }
      res = await fetch(document ? `/api/documents/${document.id}` : '/api/documents', {
        method: document ? 'PATCH' : 'POST',
        body: form,
      })
    } catch (error) {
      setBusy(false)
      toast.error((error instanceof Error && error.message) || vi.errors.generic)
      return
    }
    setBusy(false)
    if (res.ok) {
      if (document) toast.success(vi.documents.saved)
      setOpen(false)
      if (!document) {
        setDocName('')
        setIssuedDate('')
        setExpiryDate('')
        setTerm(UNSET)
        setWarnDays(String(DEFAULT_WARN_DAYS))
        setOriginal(UNSET)
        setFileFolder('')
        setIssuingAuthority('')
        setNotes('')
      }
      if (scanRef.current) scanRef.current.value = ''
      router.refresh()
    } else {
      const data = await res.json().catch(() => null)
      toast.error(data?.error ?? vi.errors.generic)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant={document ? 'ghost' : 'default'}>
          {document ? vi.common.edit : vi.common.add}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{vi.documents.title}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <Field>
            <FieldLabel htmlFor={`docName-${document?.id ?? 'new'}`}>
              {vi.documents.name}
            </FieldLabel>
            <Input
              id={`docName-${document?.id ?? 'new'}`}
              value={docName}
              onChange={(e) => setDocName(e.target.value)}
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field>
              <FieldLabel>{vi.documents.type}</FieldLabel>
              <Select value={docType} onValueChange={setDocType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {types.map((type) => (
                    <SelectItem key={type.id} value={type.id}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel>{vi.documents.term}</FieldLabel>
              <Select value={term} onValueChange={changeTerm}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={UNSET}>{vi.documents.termUnset}</SelectItem>
                  {VALIDITY_TERMS.map((value) => (
                    <SelectItem key={value} value={value}>
                      {vi.validityTerm[value]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field>
              <FieldLabel htmlFor={`issuedDate-${document?.id ?? 'new'}`}>
                {vi.documents.signedDate}
              </FieldLabel>
              <Input
                id={`issuedDate-${document?.id ?? 'new'}`}
                type="date"
                value={issuedDate}
                onChange={(e) => changeIssued(e.target.value)}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor={`expiryDate-${document?.id ?? 'new'}`}>
                {vi.documents.expiry}
              </FieldLabel>
              <Input
                id={`expiryDate-${document?.id ?? 'new'}`}
                type="date"
                value={expiryDate}
                disabled={term === 'none'}
                onChange={(e) => setExpiryDate(e.target.value)}
              />
            </Field>
          </div>
          {term !== UNSET && term !== 'none' && (
            <p className="text-muted-foreground -mt-2 text-xs">{vi.documents.termAutoHint}</p>
          )}
          <div className="grid grid-cols-2 gap-3">
            <Field>
              <FieldLabel htmlFor={`warnDays-${document?.id ?? 'new'}`}>
                {vi.documents.warnDays}
              </FieldLabel>
              <Input
                id={`warnDays-${document?.id ?? 'new'}`}
                type="number"
                min={0}
                inputMode="numeric"
                value={warnDays}
                disabled={term === 'none'}
                onChange={(e) => setWarnDays(e.target.value)}
              />
            </Field>
            <Field>
              <FieldLabel>{vi.documents.original}</FieldLabel>
              <Select value={original} onValueChange={setOriginal}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={UNSET}>{vi.documents.originalUnknown}</SelectItem>
                  <SelectItem value="yes">{vi.documents.originalYes}</SelectItem>
                  <SelectItem value="no">{vi.documents.originalNo}</SelectItem>
                </SelectContent>
              </Select>
            </Field>
          </div>
          <Field>
            <FieldLabel htmlFor={`folder-${document?.id ?? 'new'}`}>
              {vi.documents.folder}
            </FieldLabel>
            <Input
              id={`folder-${document?.id ?? 'new'}`}
              value={fileFolder}
              onChange={(e) => setFileFolder(e.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor={`authority-${document?.id ?? 'new'}`}>
              {vi.documents.authority}
            </FieldLabel>
            <Input
              id={`authority-${document?.id ?? 'new'}`}
              value={issuingAuthority}
              onChange={(e) => setIssuingAuthority(e.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor={`notes-${document?.id ?? 'new'}`}>{vi.documents.notes}</FieldLabel>
            <Textarea
              id={`notes-${document?.id ?? 'new'}`}
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel>{vi.documents.scan}</FieldLabel>
            <Input ref={scanRef} type="file" accept="image/*,.pdf" />
          </Field>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            {vi.common.cancel}
          </Button>
          <Button onClick={submit} loading={busy}>
            {vi.common.save}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function DocumentDelete({ id }: { id: string }) {
  const { busy, save } = useSaveAction()
  return (
    <Button
      variant="ghost"
      size="sm"
      loading={busy}
      onClick={() => {
        if (window.confirm(vi.documents.confirmDelete))
          save(`/api/documents/${id}`, { method: 'DELETE', success: vi.documents.deleted })
      }}
    >
      {vi.common.delete}
    </Button>
  )
}
