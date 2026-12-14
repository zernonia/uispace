// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCursorTrail, type CursorTrailElement } from '@registry-pro/web/cursor-trail'

export function mount(root: HTMLElement) {
  defineCursorTrail()

  const el = document.createElement('us-cursor-trail') as CursorTrailElement
  el.innerHTML = "<strong class=\"pro-label\">Draw with the pointer</strong>"
  const apply = () => {
    el.color = '#f472b6'
  }
  apply()


  root.append(el)
}
