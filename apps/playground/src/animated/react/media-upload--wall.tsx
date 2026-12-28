/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { MediaUpload } from '@registry/react/media-upload'
import { useLog } from '../../components/react/log'
import { boatFiles, pretendSend, boatSources, boatImages, wallPhotos, cameraOnly, listingLimits } from '../items'

export function Example() {
  const log = useLog()
  const [look, setLook] = useState('cards')
  return (
    <MediaUpload files={wallPhotos} send={pretendSend} layout={'grid'} sources={cameraOnly} accept={'image/*'} editable={true} prompt={'Drop your photos'} mediaHeight={'auto'} columns={3} limits={listingLimits} hint={'At least 400 pixels a side'} onUploaded={(e) => log(`${e.file.name} is up`)} />
  )
}
