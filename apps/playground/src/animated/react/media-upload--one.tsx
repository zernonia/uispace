/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { MediaUpload } from '@registry/react/media-upload'
import { useLog } from '../../components/react/log'
import { listingPhotos, pretendSend } from '../items'

export function Example() {
  const log = useLog()
  return (
    <MediaUpload send={pretendSend} accept={'image/*'} maxMb={20} shrinkTo={2400} editable={true} prompt={'Drop a cover photo'} maxFiles={1} minSide={400} hint={'At least 400 pixels on the short side'} onUploaded={(e) => log(`${e.file.name} is up`)} />
  )
}
