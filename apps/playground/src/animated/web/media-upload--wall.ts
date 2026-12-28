// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineMediaUpload, type MediaUploadElement } from '@registry/web/media-upload'
import { log } from '../../components/web/log'
import { boatFiles, pretendSend, boatSources, boatImages, wallPhotos, cameraOnly, listingLimits } from '../items'

export function mount(root: HTMLElement) {
  defineMediaUpload()
  let look = 'cards'
  const el = document.createElement('us-media-upload') as MediaUploadElement
  const apply = () => {
    el.files = wallPhotos
    el.send = pretendSend
    el.layout = 'grid'
    el.sources = cameraOnly
    el.accept = 'image/*'
    el.editable = true
    el.prompt = 'Drop your photos'
    el.mediaHeight = 'auto'
    el.columns = 3
    el.limits = listingLimits
    el.hint = 'At least 400 pixels a side'
  }
  apply()

  el.addEventListener('uploaded', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.file.name} is up`)
  })
  root.append(el)
}
