'use client'
// Generated from registry/media-upload/media-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// Drop, paste or choose photos, films and papers. Each one shows at once, is checked and made smaller, goes up a few at a time, and can be put in order, edited, stopped or tried again.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createMediaUpload, type MediaFile, type SendFile } from '@uispace/core/media-upload'
import { PhotoEditor } from './photo-editor'

export interface MediaUploadProps {
  files?: MediaFile[]
  send?: SendFile
  accept?: string
  maxMb?: number
  maxFiles?: number
  minSide?: number
  shrinkTo?: number
  layout?: 'grid' | 'list'
  editable?: boolean
  manual?: boolean
  name?: string
  prompt?: string
  hint?: string
  onFilesChange?: (event: { files: MediaFile[] }) => void
  onUploaded?: (event: { file: MediaFile; result: unknown }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function MediaUpload(props: MediaUploadProps) {
  const [controller] = useState(() => createMediaUpload({ files: props.files, send: props.send, accept: props.accept, maxMb: props.maxMb, maxFiles: props.maxFiles, minSide: props.minSide, shrinkTo: props.shrinkTo, layout: props.layout, editable: props.editable, manual: props.manual, name: props.name, prompt: props.prompt, hint: props.hint }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onFilesChange, onUploaded: props.onUploaded })
  })
  useEffect(() => controller.setFiles(props.files), [controller, props.files])
  useEffect(() => controller.setSend(props.send), [controller, props.send])
  useEffect(() => controller.setAccept(props.accept), [controller, props.accept])
  useEffect(() => controller.setMaxMb(props.maxMb), [controller, props.maxMb])
  useEffect(() => controller.setMaxFiles(props.maxFiles), [controller, props.maxFiles])
  useEffect(() => controller.setMinSide(props.minSide), [controller, props.minSide])
  useEffect(() => controller.setShrinkTo(props.shrinkTo), [controller, props.shrinkTo])
  useEffect(() => controller.setLayout(props.layout), [controller, props.layout])
  useEffect(() => controller.setEditable(props.editable), [controller, props.editable])
  useEffect(() => controller.setManual(props.manual), [controller, props.manual])
  useEffect(() => controller.setName(props.name), [controller, props.name])
  useEffect(() => controller.setPrompt(props.prompt), [controller, props.prompt])
  useEffect(() => controller.setHint(props.hint), [controller, props.hint])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'media-upload', controller: controller, agent: {'actions':{'start':'Send the files that are waiting.','remove':'Take a file out: pass its id.','retry':'Try a file that failed again: pass its id.','edit':'Open a photo in the editor: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="media-upload" data-us="" ref={root} aria-label={state.prompt} data-layout={state.layout} data-over={state.over ? '' : undefined} data-near={state.near ? '' : undefined} data-some={state.some ? '' : undefined} data-one={state.many ? undefined : ''} className={props.className}>
      <input type="file" data-slot="media-upload-input" tabIndex={-1} aria-hidden="true" accept={state.accept || undefined} multiple={state.many} />
      {state.field ? (
        <input type="file" data-slot="media-upload-value" tabIndex={-1} aria-hidden="true" name={state.field} multiple={state.many} />
      ) : null}
      {!state.full ? (
        <button type="button" data-slot="media-upload-browse" onClick={() => controller.browse()}>
          <span data-slot="media-upload-pile" aria-hidden="true">
            <i></i>
            <i></i>
            <i>
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                <path d="M12 15V4"></path>
                <path d="m7.5 8.5 4.5-4.5 4.5 4.5"></path>
                <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"></path>
              </svg>
            </i>
          </span>
          <span data-slot="media-upload-words"><b>{state.prompt}</b><small>{state.hint}</small></span>
          <span data-slot="media-upload-choose" aria-hidden="true">Choose</span>
        </button>
      ) : null}
      {state.some ? (
        <ol data-slot="media-upload-files">
          {state.files.map((f) => (
            <li key={f.id} data-slot="media-upload-item" data-id={f.id} data-held={f.held ? '' : undefined}>
              <div data-slot="media-upload-card" tabIndex={0} role="group" aria-label={f.said} data-status={f.status} data-movable={f.movable ? '' : undefined} style={{ '--p': f.p } as CSSProperties}>
                <div data-slot="media-upload-picture">
                  {f.photo ? (
                    <img alt="" draggable="false" decoding="async" src={f.url} />
                  ) : null}
                  {f.film ? (
                    <video preload="metadata" aria-hidden="true" src={f.url}></video>
                  ) : null}
                  {!f.photo && !f.film ? (
                    <span data-slot="media-upload-paper">{f.kind}</span>
                  ) : null}
                  {f.film ? (
                    <i data-slot="media-upload-film" aria-hidden="true">
                      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M7 4v16l13-8Z"></path></svg>
                    </i>
                  ) : null}
                  {f.busy ? (
                    <svg data-slot="media-upload-ring" viewBox="0 0 36 36" aria-hidden="true">
                      <circle cx="18" cy="18" r="14"></circle>
                      <circle cx="18" cy="18" r="14" pathLength="1"></circle>
                    </svg>
                  ) : null}
                  {f.status === 'done' ? (
                    <i data-slot="media-upload-tick" aria-hidden="true">
                      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="m5 12.5 4.5 4.5L19 7.5"></path></svg>
                    </i>
                  ) : null}
                </div>
                <div data-slot="media-upload-about"><b>{f.name}</b><small>{f.note}</small></div>
                <div data-slot="media-upload-actions">
                  {f.canRetry ? (
                    <button type="button" data-slot="media-upload-button" aria-label={f.retryLabel} onClick={() => controller.retry(f.id)}>
                      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                        <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
                        <path d="M21 3v5h-5"></path>
                        <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
                        <path d="M3 21v-5h5"></path>
                      </svg>
                    </button>
                  ) : null}
                  {f.canEdit ? (
                    <button type="button" data-slot="media-upload-button" aria-label={f.editLabel} onClick={() => controller.edit(f.id)}>
                      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                        <path d="M12 20h9"></path>
                        <path d="M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"></path>
                      </svg>
                    </button>
                  ) : null}
                  <button type="button" data-slot="media-upload-button" aria-label={f.removeLabel} onClick={() => controller.remove(f.id)}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ol>
      ) : null}
      {state.start ? (
        <button type="button" data-slot="button" data-variant="solid" onClick={() => controller.start()}>{state.start}</button>
      ) : null}
      <span data-slot="sr-only" role="status">{state.said}</span>
      {state.editing ? (
        <div data-slot="media-upload-editor" data-us="" role="dialog" aria-modal="true" aria-label={state.editLabel}>
          <PhotoEditor doneLabel="Use it" image={state.editUrl} alt={state.editName} closable={true} maxSize={state.editSize} onSave={($event) => controller.edited($event)} onDismiss={() => controller.closeEditor()} />
        </div>
      ) : null}
    </section>
  )
}
