// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineOrb, type OrbElement } from '@registry-pro/web/orb'

export function mount(root: HTMLElement) {
  defineOrb()

  const el = document.createElement('us-orb') as OrbElement
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
