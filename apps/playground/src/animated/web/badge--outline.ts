// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBadge, type BadgeElement } from '@registry/web/badge'
import { cycle, badgeVariants } from '../items'

export function mount(root: HTMLElement) {
  defineBadge()
  let variant = 'outline'
  const el = document.createElement('uv-badge') as BadgeElement
  el.innerHTML = "<span>Beta</span>"
  const apply = () => {
    el.variant = variant
  }
  apply()

  root.append(el)
}
