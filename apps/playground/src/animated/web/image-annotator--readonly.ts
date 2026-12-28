// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineImageAnnotator, type ImageAnnotatorElement } from '@registry/web/image-annotator'
import { log } from '../../components/web/log'
import { deskPhoto, deskPins, annotatorMe } from '../items'

export function mount(root: HTMLElement) {
  defineImageAnnotator()

  const el = document.createElement('us-image-annotator') as ImageAnnotatorElement
  const apply = () => {
    el.src = deskPhoto
    el.pins = deskPins
    el.me = annotatorMe
    el.alt = 'A desk by the window, before the shoot'
    el.readonly = true
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.action}: ${e.pin.notes.at(-1)?.text ?? ""}`)
  })
  root.append(el)
}
