// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineButtonGroup, type ButtonGroupElement } from '@registry/web/button-group'

export function mount(root: HTMLElement) {
  defineButtonGroup()
  let orientation = 'vertical'
  const el = document.createElement('us-button-group') as ButtonGroupElement
  el.innerHTML = "<div class=\"group-demo\"><button data-slot=\"button\" data-variant=\"outline\" type=\"button\">Archive</button><button data-slot=\"button\" data-variant=\"outline\" type=\"button\">Report</button><button data-slot=\"button\" data-variant=\"outline\" type=\"button\">Snooze</button></div>"
  const apply = () => {
    el.orientation = orientation
  }
  apply()


  root.append(el)
}
