/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { MediaUpload } from '@registry/react/media-upload'
import { useLog } from '../../components/react/log'
import { boatFiles, pretendSend, boatSources, boatImages, squareImages } from '../items'

export function Example() {
  const log = useLog()
  const [look, setLook] = useState('cards')
  return (
    <MediaUpload send={pretendSend} layout={'cards'} accept={'image/*'} images={squareImages} editable={true} prompt={'Drop a cover photo'} columns={1} maxFiles={1} hint={'It is cut to a square and made small'} onUploaded={(e) => log(`${e.file.name} is up`)} />
  )
}
