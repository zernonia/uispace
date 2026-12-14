// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// The context FileUploadRoot shares with its parts.
import { inject, provide, type InjectionKey, type ShallowRef } from 'vue'
import type { createFileUpload } from '@uispace/core/file-upload'

type Controller = ReturnType<typeof createFileUpload>
type State = ReturnType<Controller['getState']>

export interface FileUploadContextValue {
  controller: Controller
  state: Readonly<ShallowRef<State>>
}

const key: InjectionKey<FileUploadContextValue> = Symbol('FileUpload')

export const provideFileUploadContext = (value: FileUploadContextValue) => provide(key, value)

export function useFileUploadContext(part: string): FileUploadContextValue {
  const value = inject(key, null)
  if (!value) throw new Error(`<FileUpload${part}> must be inside <FileUploadRoot>`)
  return value
}
