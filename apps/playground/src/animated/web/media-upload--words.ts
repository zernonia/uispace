// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineMediaUpload, type MediaUploadElement } from '@registry/web/media-upload'
import { log } from '../../components/web/log'
import { boatFiles, pretendSend, boatSources, boatImages, wallPhotos, uploadInMalay, cameraOnly } from '../items'

export function mount(root: HTMLElement) {
  defineMediaUpload()
  let look = 'cards'
  const el = document.createElement('us-media-upload') as MediaUploadElement
  const apply = () => {
    el.files = wallPhotos.slice(0, 3)
    el.send = pretendSend
    el.layout = 'grid'
    el.sources = cameraOnly
    el.accept = 'image/*'
    el.maxMb = 50
    el.editable = true
    el.words = uploadInMalay
    el.locale = 'ms-MY'
  }
  apply()

  el.addEventListener('uploaded', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.file.name} is up`)
  })
  root.append(el)
}
