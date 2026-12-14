// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSidebar, type SidebarElement } from '@registry/web/sidebar'
import { log } from '../../components/web/log'
import { sidebarGroups } from '../items'

export function mount(root: HTMLElement) {
  defineSidebar()

  const el = document.createElement('us-sidebar') as SidebarElement
  const apply = () => {
    el.groups = sidebarGroups
    el.value = 'inbox'
    el.collapsed = true
  }
  apply()

  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Opened ${e.value}`)
  })
  root.append(el)
}
