'use client'
// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// The file upload as parts: holds the files and their uploads, and reports each one done (`upload`). Without a Dropzone, files can be dropped anywhere inside it.
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createFileUpload } from '@uispace/core/file-upload'
import { FileUploadContext } from './file-upload-context'

export interface FileUploadRootProps {
  accept?: string
  maxMb?: number
  hint?: string
  onUpload?: (event: { name: string }) => void
  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function FileUploadRoot(props: FileUploadRootProps) {
  const [controller] = useState(() => createFileUpload({ accept: props.accept, maxMb: props.maxMb, hint: props.hint }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onUpload: props.onUpload })
  })
  useEffect(() => controller.setAccept(props.accept), [controller, props.accept])
  useEffect(() => controller.setMaxMb(props.maxMb), [controller, props.maxMb])
  useEffect(() => controller.setHint(props.hint), [controller, props.hint])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'file-upload', controller: controller, agent: {'actions':{'remove':'Remove a file from the list: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <FileUploadContext.Provider value={{ controller, state }}>
      <div data-slot="file-upload" data-us="" ref={root} className={props.className}>
        {props.children}
        <input type="file" multiple hidden data-slot="file-upload-input" tabIndex={-1} accept={state.accept} />
      </div>
    </FileUploadContext.Provider>
  )
}
