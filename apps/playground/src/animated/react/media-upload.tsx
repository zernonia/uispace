/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { MediaUpload } from '@registry/react/media-upload'
import { useLog } from '../../components/react/log'
import { boatFiles, pretendSend, boatSources, boatImages } from '../items'

export function Example() {
  const log = useLog()
  const [look, setLook] = useState('cards')
  return (
    <div data-slot="stack">
      <MediaUpload files={boatFiles} send={pretendSend} layout={look} sources={boatSources} accept={'image/*,video/*,audio/*,.pdf,.txt'} maxMb={50} images={boatImages} parallax={14} editable={true} renameable={true} prompt={'Drop photos, films or sound'} onUploaded={(e) => log(`${e.file.name} is up`)} />
      <div data-slot="controls"><button type="button" onClick={() => setLook('cards')}>Cards</button><button type="button" onClick={() => setLook('grid')}>Grid</button><button type="button" onClick={() => setLook('list')}>List</button></div>
    </div>
  )
}
