'use client'
// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// The files, each with its progress, its status and a remove button.
import { type CSSProperties } from 'react'
import { useFileUploadContext } from './file-upload-context'

export interface FileUploadListProps {
}

export function FileUploadList() {
  const { controller, state } = useFileUploadContext('List')

  return (
    <>
      {state.any ? (
        <ul data-slot="file-upload-list" aria-live="polite">
          {state.files.map((f) => (
            <li key={f.id} data-slot="file-upload-file" data-status={f.status} style={{ '--pct': f.pct, '--i': f.i } as CSSProperties}>
              <span data-slot="file-upload-glyph" aria-hidden="true"></span>
              <span data-slot="file-upload-name"><b>{f.name}</b><small>{f.size}{' · '}{f.note}</small></span>
              <span data-slot="file-upload-bar" aria-hidden="true"></span>
              <button type="button" data-slot="file-upload-remove" aria-label="Remove" onClick={() => controller.remove(f.id)}>×</button>
            </li>
          ))}
        </ul>
      ) : null}
    </>
  )
}
