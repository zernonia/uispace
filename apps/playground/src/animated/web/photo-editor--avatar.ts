// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePhotoEditor, type PhotoEditorElement } from '@registry/web/photo-editor'
import { log } from '../../components/web/log'
import { editorPhoto, savedPhoto } from '../items'

export function mount(root: HTMLElement) {
  definePhotoEditor()

  const el = document.createElement('us-photo-editor') as PhotoEditorElement
  const apply = () => {
    el.image = editorPhoto
    el.alt = 'Sea stacks off a black beach'
    el.maxSize = 512
    el.doneLabel = 'Set as cover'
    el.tabs = ['crop']
    el.aspects = [{ label: 'Square', value: 1 }]
    el.type = 'image/webp'
  }
  apply()

  el.addEventListener('save', (event) => {
    const e = (event as CustomEvent).detail
    log(root, savedPhoto(e))
  })
  root.append(el)
}
