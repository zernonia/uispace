// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePhotoEditor, type PhotoEditorElement } from '@registry/web/photo-editor'
import { log } from '../../components/web/log'
import { editorPhoto, savedPhoto, lakePhoto, lakeEdits } from '../items'

export function mount(root: HTMLElement) {
  definePhotoEditor()

  const el = document.createElement('us-photo-editor') as PhotoEditorElement
  const apply = () => {
    el.image = lakePhoto
    el.alt = 'A desk by the window'
    el.maxSize = 2400
    el.doneLabel = 'Done'
    el.edits = lakeEdits
    el.tab = 'draw'
  }
  apply()

  el.addEventListener('save', (event) => {
    const e = (event as CustomEvent).detail
    log(root, savedPhoto(e))
  })
  root.append(el)
}
