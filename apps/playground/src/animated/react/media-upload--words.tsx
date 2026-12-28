/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { MediaUpload } from '@registry/react/media-upload'
import { useLog } from '../../components/react/log'
import { boatFiles, pretendSend, boatSources, boatImages, wallPhotos, uploadInMalay, cameraOnly } from '../items'

export function Example() {
  const log = useLog()
  const [look, setLook] = useState('cards')
  return (
    <MediaUpload files={wallPhotos.slice(0, 3)} send={pretendSend} layout={'grid'} sources={cameraOnly} accept={'image/*'} maxMb={50} editable={true} words={uploadInMalay} locale={'ms-MY'} onUploaded={(e) => log(`${e.file.name} is up`)} />
  )
}
