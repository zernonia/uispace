// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineGradientEditor, type GradientEditorElement } from '@registry/web/gradient-editor'
import { log } from '../../components/web/log'
import { duskGradient, wheelGradient } from '../items'

export function mount(root: HTMLElement) {
  defineGradientEditor()

  const el = document.createElement('us-gradient-editor') as GradientEditorElement
  const apply = () => {
    el.value = wheelGradient
    el.label = 'Wheel'
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, e.css)
  })
  root.append(el)
}
