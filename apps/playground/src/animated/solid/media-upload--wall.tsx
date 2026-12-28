// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { MediaUpload } from '@registry/solid/media-upload'
import { useLog } from '../../components/solid/log'
import { boatFiles, pretendSend, boatSources, boatImages, wallPhotos, cameraOnly, listingLimits } from '../items'

export function Example() {
  const log = useLog()
  const [look, setLook] = createSignal('cards')
  return (
    <MediaUpload files={wallPhotos} send={pretendSend} layout={'grid'} sources={cameraOnly} accept={'image/*'} editable={true} prompt={'Drop your photos'} mediaHeight={'auto'} columns={3} limits={listingLimits} hint={'At least 400 pixels a side'} onUploaded={(e) => log(`${e.file.name} is up`)} />
  )
}
