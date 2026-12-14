// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTiltCard, type TiltCardElement } from '@registry/web/tilt-card'

export function mount(root: HTMLElement) {
  defineTiltCard()

  const el = document.createElement('us-tilt-card') as TiltCardElement
  el.innerHTML = "<div class=\"tilt-demo\"><small>Membership</small><strong>uispace Team</strong><span>•••• 2027</span></div>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
