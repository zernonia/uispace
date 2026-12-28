// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineMediaUpload, type MediaUploadElement } from '@registry/web/media-upload'
import { log } from '../../components/web/log'
import { boatFiles, pretendSend, boatSources, boatImages, squareImages } from '../items'

export function mount(root: HTMLElement) {
  defineMediaUpload()
  let look = 'cards'
  const el = document.createElement('us-media-upload') as MediaUploadElement
  const apply = () => {
    el.send = pretendSend
    el.layout = 'cards'
    el.accept = 'image/*'
    el.images = squareImages
    el.editable = true
    el.prompt = 'Drop a cover photo'
    el.columns = 1
    el.maxFiles = 1
    el.hint = 'It is cut to a square and made small'
  }
  apply()

  el.addEventListener('uploaded', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.file.name} is up`)
  })
  root.append(el)
}
