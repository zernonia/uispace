// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// FileUpload as parts: one import for the root and every part.
import { FileUploadRootElement, defineFileUploadRoot } from './file-upload-root'
import { FileUploadDropzoneElement, defineFileUploadDropzone } from './file-upload-dropzone'
import { FileUploadTriggerElement, defineFileUploadTrigger } from './file-upload-trigger'
import { FileUploadListElement, defineFileUploadList } from './file-upload-list'

export { FileUploadRootElement, defineFileUploadRoot, FileUploadDropzoneElement, defineFileUploadDropzone, FileUploadTriggerElement, defineFileUploadTrigger, FileUploadListElement, defineFileUploadList }
/** Registers <us-file-upload-root> and its parts, the root first. */
export function defineFileUploadParts() {
  defineFileUploadRoot()
  defineFileUploadDropzone()
  defineFileUploadTrigger()
  defineFileUploadList()
}
