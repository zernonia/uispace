/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { MediaUpload } from '@registry/react/media-upload'
import { useLog } from '../../components/react/log'
import { listingPhotos, pretendSend } from '../items'

export function Example() {
  const log = useLog()
  return (
    <MediaUpload files={listingPhotos} send={pretendSend} accept={'image/*,video/*,.pdf'} maxMb={20} shrinkTo={2400} editable={true} prompt={'Drop photos of the boat'} onUploaded={(e) => log(`${e.file.name} is up`)} />
  )
}
