// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePillTabs, type PillTabsElement } from '@registry/web/pill-tabs'
import { log } from '../../components/web/log'
import { tabs } from '../items'

export function mount(root: HTMLElement) {
  definePillTabs()

  const el = document.createElement('us-pill-tabs') as PillTabsElement
  const apply = () => {
    el.items = tabs.slice(0, 2)
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Showing ${e.item.label}`)
  })
  root.append(el)
}
