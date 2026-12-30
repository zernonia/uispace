/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FileUploadDropzone, FileUploadTrigger, FileUploadList, FileUploadRoot } from '@registry/react/file-upload-parts'
import { useLog } from '../../components/react/log'
import { pretendSend } from '../items'

export function Example() {
  const log = useLog()
  return (
    <FileUploadRoot accept={'image/*,.pdf'} maxMb={5} send={pretendSend} onUpload={(e) => log(`Uploaded ${e.name}`)}>
      <FileUploadDropzone>
        <FileUploadTrigger>Choose files</FileUploadTrigger>
      </FileUploadDropzone>
      <FileUploadList />
    </FileUploadRoot>
  )
}
