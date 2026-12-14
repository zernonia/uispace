'use client'
// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that opens the file chooser. Its children are its label.
import { type ReactNode } from 'react'
import { useFileUploadContext } from './file-upload-context'

export interface FileUploadTriggerProps {

  children?: ReactNode
}

export function FileUploadTrigger(props: FileUploadTriggerProps) {
  const { controller } = useFileUploadContext('Trigger')

  return (
    <button type="button" data-slot="file-upload-browse" onClick={() => controller.browse()}>
      {props.children ?? (
        'Browse files'
      )}
    </button>
  )
}
