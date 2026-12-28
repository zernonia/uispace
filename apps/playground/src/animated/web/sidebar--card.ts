// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSidebar, type SidebarElement } from '@registry/web/sidebar'
import { log } from '../../components/web/log'
import { appGroups, appSpaces, appUser } from '../items'

export function mount(root: HTMLElement) {
  defineSidebar()
  let page = 'Inbox'
  const el = document.createElement('us-sidebar') as SidebarElement
  const apply = () => {
    el.groups = appGroups
    el.value = page
    el.workspaces = appSpaces
  }
  apply()

  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    page = e.value
    apply()
    log(root, `Opened ${e.value}`)
  })
  el.addEventListener('workspacechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Moved to ${e.value}`)
  })
  el.addEventListener('action', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Chose ${e.value}`)
  })
  root.append(el)
}
