// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineMediaUpload, type MediaUploadElement } from '@registry/web/media-upload'
import { log } from '../../components/web/log'
import { listingPhotos, pretendSend } from '../items'

export function mount(root: HTMLElement) {
  defineMediaUpload()

  const el = document.createElement('us-media-upload') as MediaUploadElement
  const apply = () => {
    el.send = pretendSend
    el.accept = 'image/*'
    el.maxMb = 20
    el.shrinkTo = 2400
    el.editable = true
    el.prompt = 'Drop a cover photo'
    el.maxFiles = 1
    el.minSide = 400
    el.hint = 'At least 400 pixels on the short side'
  }
  apply()

  el.addEventListener('uploaded', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.file.name} is up`)
  })
  root.append(el)
}
