'use client'

import { useState } from 'react'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { useSaveAction } from '@/hooks/use-save-action'
import { vi } from '@/messages/vi'

type TypeWithUsage = { id: string; label: string; used: number }

function TypeRow({ type }: { type: TypeWithUsage }) {
  const [label, setLabel] = useState(type.label)
  const rename = useSaveAction()
  const remove = useSaveAction()
  const changed = label.trim() !== '' && label.trim() !== type.label

  return (
    <li className="flex items-center gap-2">
      <Input value={label} onChange={(e) => setLabel(e.target.value)} aria-label={type.label} />
      <span className="text-muted-foreground w-20 shrink-0 text-right text-xs">
        {vi.documents.typeInUse(type.used)}
      </span>
      <Button
        size="sm"
        variant="outline"
        disabled={!changed}
        loading={rename.busy}
        onClick={() =>
          rename.save(`/api/document-types/${type.id}`, {
            method: 'PATCH',
            body: { label: label.trim() },
            success: vi.documents.typeSaved,
          })
        }
      >
        {vi.common.save}
      </Button>
      <Button
        size="sm"
        variant="ghost"
        disabled={type.used > 0}
        loading={remove.busy}
        onClick={() =>
          remove.save(`/api/document-types/${type.id}`, {
            method: 'DELETE',
            success: vi.documents.typeDeleted,
          })
        }
      >
        {vi.common.delete}
      </Button>
    </li>
  )
}

/** The quản trị viên's list of loại giấy tờ: add, rename, and drop unused ones. */
export function DocumentTypesDialog({ types }: { types: TypeWithUsage[] }) {
  const [draft, setDraft] = useState('')
  const add = useSaveAction()

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          {vi.documents.types}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{vi.documents.typesTitle}</DialogTitle>
          <DialogDescription>{vi.documents.typesHint}</DialogDescription>
        </DialogHeader>
        <ul className="space-y-2">
          {types.map((type) => (
            // Keyed by label too, so a rename saved elsewhere resets the field.
            <TypeRow key={`${type.id}:${type.label}`} type={type} />
          ))}
        </ul>
        <form
          className="flex gap-2 border-t pt-4"
          onSubmit={(e) => {
            e.preventDefault()
            add.save(
              '/api/document-types',
              { method: 'POST', body: { label: draft.trim() }, success: vi.documents.typeSaved },
              { onSuccess: () => setDraft('') }
            )
          }}
        >
          <Input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={vi.documents.newType}
            aria-label={vi.documents.newType}
          />
          <Button type="submit" size="sm" disabled={!draft.trim()} loading={add.busy}>
            {vi.common.add}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
