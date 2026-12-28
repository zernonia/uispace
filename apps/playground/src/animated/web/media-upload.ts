// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineMediaUpload, type MediaUploadElement } from '@registry/web/media-upload'
import { log } from '../../components/web/log'
import { boatFiles, pretendSend, boatSources, boatImages } from '../items'

export function mount(root: HTMLElement) {
  defineMediaUpload()
  let look = 'cards'
  const el = document.createElement('us-media-upload') as MediaUploadElement
  const apply = () => {
    el.files = boatFiles
    el.send = pretendSend
    el.layout = look
    el.sources = boatSources
    el.accept = 'image/*,video/*,audio/*,.pdf,.txt'
    el.maxMb = 50
    el.images = boatImages
    el.parallax = 14
    el.editable = true
    el.renameable = true
    el.prompt = 'Drop photos, films or sound'
  }
  apply()

  el.addEventListener('uploaded', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.file.name} is up`)
  })
  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Cards"
  b0.addEventListener('click', () => {
    look = 'cards'
    apply()
  })
  row.append(b0)
  const b1 = document.createElement('button')
  b1.type = 'button'
  b1.textContent = "Grid"
  b1.addEventListener('click', () => {
    look = 'grid'
    apply()
  })
  row.append(b1)
  const b2 = document.createElement('button')
  b2.type = 'button'
  b2.textContent = "List"
  b2.addEventListener('click', () => {
    look = 'list'
    apply()
  })
  row.append(b2)
  stack.append(el, row)
  root.append(stack)
}
