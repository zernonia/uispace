// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { MediaUpload } from '@registry/solid/media-upload'
import { useLog } from '../../components/solid/log'
import { boatFiles, pretendSend, boatSources, boatImages, paperFiles, shakySend } from '../items'

export function Example() {
  const log = useLog()
  const [look, setLook] = createSignal('cards')
  return (
    <MediaUpload files={paperFiles} send={shakySend} layout={'list'} maxMb={50} renameable={true} prompt={'Add the papers'} manual={true} hint={'Photos, scans or PDFs'} onUploaded={(e) => log(`${e.file.name} is up`)} />
  )
}
