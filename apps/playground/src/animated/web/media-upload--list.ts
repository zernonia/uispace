// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineMediaUpload, type MediaUploadElement } from '@registry/web/media-upload'
import { log } from '../../components/web/log'
import { listingPhotos, pretendSend, paperFiles, shakySend } from '../items'

export function mount(root: HTMLElement) {
  defineMediaUpload()

  const el = document.createElement('us-media-upload') as MediaUploadElement
  const apply = () => {
    el.files = paperFiles
    el.send = shakySend
    el.maxMb = 20
    el.shrinkTo = 2400
    el.prompt = 'Add the papers'
    el.layout = 'list'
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
