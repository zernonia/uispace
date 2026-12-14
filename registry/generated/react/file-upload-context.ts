'use client'
// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// The context FileUploadRoot shares with its parts.
import { createContext, useContext } from 'react'
import type { createFileUpload } from '@uispace/core/file-upload'

type Controller = ReturnType<typeof createFileUpload>
type State = ReturnType<Controller['getState']>

export interface FileUploadContextValue {
  controller: Controller
  state: State
}

export const FileUploadContext = /* @__PURE__ */ createContext<FileUploadContextValue | null>(null)

export function useFileUploadContext(part: string): FileUploadContextValue {
  const value = useContext(FileUploadContext)
  if (!value) throw new Error(`<FileUpload${part}> must be inside <FileUploadRoot>`)
  return value
}
