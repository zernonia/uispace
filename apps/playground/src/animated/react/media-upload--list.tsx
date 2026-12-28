/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { MediaUpload } from '@registry/react/media-upload'
import { useLog } from '../../components/react/log'
import { listingPhotos, pretendSend, paperFiles, shakySend } from '../items'

export function Example() {
  const log = useLog()
  return (
    <MediaUpload files={paperFiles} send={shakySend} maxMb={20} shrinkTo={2400} prompt={'Add the papers'} layout={'list'} manual={true} hint={'Photos, scans or PDFs'} onUploaded={(e) => log(`${e.file.name} is up`)} />
  )
}
