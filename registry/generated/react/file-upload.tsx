'use client'
// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// A drop zone that lifts and glows as files are dragged over it; each dropped or chosen file goes up with its own progress bar and ends in a tick.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createFileUpload, type SendFile } from '@uispace/core/file-upload'

export interface FileUploadProps {
  accept?: string
  maxMb?: number
  hint?: string
  send?: SendFile
  onAdd?: (event: { file: File }) => void
  onUpload?: (event: { name: string; file: File; result: unknown }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function FileUpload(props: FileUploadProps) {
  const [controller] = useState(() => createFileUpload({ accept: props.accept, maxMb: props.maxMb, hint: props.hint, send: props.send }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAdd: props.onAdd, onUpload: props.onUpload })
  })
  useEffect(() => controller.setAccept(props.accept), [controller, props.accept])
  useEffect(() => controller.setMaxMb(props.maxMb), [controller, props.maxMb])
  useEffect(() => controller.setHint(props.hint), [controller, props.hint])
  useEffect(() => controller.setSend(props.send), [controller, props.send])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'file-upload', controller: controller, agent: {'actions':{'remove':'Remove a file from the list: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="file-upload" data-us="" ref={root} className={props.className}>
      <div data-slot="file-upload-zone" data-over={state.over ? '' : undefined}>
        <span data-slot="file-upload-icon" aria-hidden="true"></span>
        <p data-slot="file-upload-prompt">
          <b>Drop files here</b>
          <span>or</span>
          <button type="button" data-slot="file-upload-browse" onClick={() => controller.browse()}>browse</button>
        </p>
        <small>{state.hint}</small>
        <input type="file" multiple hidden data-slot="file-upload-input" tabIndex={-1} accept={state.accept} />
      </div>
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
    </div>
  )
}
