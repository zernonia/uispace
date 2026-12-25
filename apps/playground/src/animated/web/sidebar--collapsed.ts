// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSidebar, type SidebarElement } from '@registry/web/sidebar'
import { log } from '../../components/web/log'
import { sidebarGroups } from '../items'

export function mount(root: HTMLElement) {
  defineSidebar()
  let page = 'inbox'
  const el = document.createElement('us-sidebar') as SidebarElement
  const apply = () => {
    el.groups = sidebarGroups
    el.value = page
    el.collapsed = true
  }
  apply()

  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    page = e.value
    apply()
    log(root, `Opened ${e.value}`)
  })
  root.append(el)
}
