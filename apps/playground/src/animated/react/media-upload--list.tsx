/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { MediaUpload } from '@registry/react/media-upload'
import { useLog } from '../../components/react/log'
import { boatFiles, pretendSend, boatSources, boatImages, paperFiles, shakySend } from '../items'

export function Example() {
  const log = useLog()
  const [look, setLook] = useState('cards')
  return (
    <MediaUpload files={paperFiles} send={shakySend} layout={'list'} maxMb={50} renameable={true} prompt={'Add the papers'} manual={true} hint={'Photos, scans or PDFs'} onUploaded={(e) => log(`${e.file.name} is up`)} />
  )
}
