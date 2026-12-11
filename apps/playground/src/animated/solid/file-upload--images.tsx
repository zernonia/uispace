// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FileUpload } from '@registry/solid/file-upload'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <FileUpload accept={'image/*'} maxMb={2} hint={'PNG or JPG, up to 2 MB'} onUpload={(e) => log(`Uploaded ${e.name}`)} />
  )
}
