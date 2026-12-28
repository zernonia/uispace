// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineMediaUpload, type MediaUploadElement } from '@registry/web/media-upload'
import { log } from '../../components/web/log'
import { boatFiles, pretendSend, boatSources, boatImages, paperFiles, shakySend } from '../items'

export function mount(root: HTMLElement) {
  defineMediaUpload()
  let look = 'cards'
  const el = document.createElement('us-media-upload') as MediaUploadElement
  const apply = () => {
    el.files = paperFiles
    el.send = shakySend
    el.layout = 'list'
    el.maxMb = 50
    el.renameable = true
    el.prompt = 'Add the papers'
    el.manual = true
    el.hint = 'Photos, scans or PDFs'
  }
  apply()

  el.addEventListener('uploaded', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.file.name} is up`)
  })
  root.append(el)
}
