// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FileUpload } from '@registry/solid/file-upload'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <FileUpload accept={'image/*,.pdf'} maxMb={5} onUpload={(e) => log(`Uploaded ${e.name}`)} />
  )
}
