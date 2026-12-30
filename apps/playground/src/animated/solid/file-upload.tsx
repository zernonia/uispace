// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FileUpload } from '@registry/solid/file-upload'
import { useLog } from '../../components/solid/log'
import { pretendSend } from '../items'

export function Example() {
  const log = useLog()
  return (
    <FileUpload accept={'image/*,.pdf'} maxMb={5} send={pretendSend} onUpload={(e) => log(`Uploaded ${e.name}`)} />
  )
}
