// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCurveEditor, type CurveEditorElement } from '@registry/web/curve-editor'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineCurveEditor()

  const el = document.createElement('us-curve-editor') as CurveEditorElement
  const apply = () => {
    el.mode = 'bezier'
    el.duration = 480
    el.label = 'Menu opens'
    el.bezier = [0.34, 1.56, 0.64, 1]
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, e.mode === 'spring' ? `${e.duration}ms, ${Math.round(e.bounce * 100)}% bounce` : e.css)
  })
  root.append(el)
}
