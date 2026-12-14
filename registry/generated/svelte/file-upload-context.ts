// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// The context FileUploadRoot shares with its parts.
import { getContext, setContext } from 'svelte'
import type { createFileUpload } from '@uispace/core/file-upload'

type Controller = ReturnType<typeof createFileUpload>
type State = ReturnType<Controller['getState']>

export interface FileUploadContextValue {
  controller: Controller
  readonly state: State
}

const key = Symbol('FileUpload')

export const setFileUploadContext = (value: FileUploadContextValue) => setContext(key, value)

export function getFileUploadContext(part: string): FileUploadContextValue {
  const value = getContext<FileUploadContextValue | undefined>(key)
  if (!value) throw new Error(`<FileUpload${part}> must be inside <FileUploadRoot>`)
  return value
}
