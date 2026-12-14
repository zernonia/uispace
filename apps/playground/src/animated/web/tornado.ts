// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTornado, type TornadoElement } from '@registry-pro/web/tornado'

export function mount(root: HTMLElement) {
  defineTornado()

  const el = document.createElement('us-tornado') as TornadoElement
  el.innerHTML = "<strong class=\"pro-label\">Steer the storm</strong>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
