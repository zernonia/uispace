// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { MediaUpload } from '@registry/solid/media-upload'
import { useLog } from '../../components/solid/log'
import { boatFiles, pretendSend, boatSources, boatImages, wallPhotos, uploadInMalay, cameraOnly } from '../items'

export function Example() {
  const log = useLog()
  const [look, setLook] = createSignal('cards')
  return (
    <MediaUpload files={wallPhotos.slice(0, 3)} send={pretendSend} layout={'grid'} sources={cameraOnly} accept={'image/*'} maxMb={50} editable={true} words={uploadInMalay} locale={'ms-MY'} onUploaded={(e) => log(`${e.file.name} is up`)} />
  )
}
