'use client'
// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// The area files are dropped on; it lifts while they are dragged over. Its children replace the prompt.
import { type ReactNode } from 'react'
import { useFileUploadContext } from './file-upload-context'

export interface FileUploadDropzoneProps {

  children?: ReactNode
}

export function FileUploadDropzone(props: FileUploadDropzoneProps) {
  const { controller, state } = useFileUploadContext('Dropzone')

  return (
    <div data-slot="file-upload-zone" data-over={state.over ? '' : undefined}>
      {props.children ?? (
        <>
          <span data-slot="file-upload-icon" aria-hidden="true"></span>
          <p data-slot="file-upload-prompt">
            <b>Drop files here</b>
            <span>or</span>
            <button type="button" data-slot="file-upload-browse" onClick={() => controller.browse()}>browse</button>
          </p>
          <small>{state.hint}</small>
        </>
      )}
    </div>
  )
}
