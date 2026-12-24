// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSidebarParts } from '@registry/web/sidebar-parts'
import { log } from '../../components/web/log'
import { sidebarGroups } from '../items'

export function mount(root: HTMLElement) {
  defineSidebarParts()
  const host = document.createElement('div')
  host.innerHTML = "<us-sidebar-root>\n  <us-sidebar-header>\n    <span class=\"sidebar-parts-brand\">\n      Acme\n    </span>\n    <us-sidebar-trigger></us-sidebar-trigger>\n  </us-sidebar-header>\n  <us-sidebar-nav>\n    <us-sidebar-group label=\"Workspace\">\n      <us-sidebar-item value=\"inbox\" icon=\"📬\" badge=\"4\">Inbox</us-sidebar-item>\n      <us-sidebar-item value=\"calendar\" icon=\"📅\">Calendar</us-sidebar-item>\n      <us-sidebar-sub value=\"projects\" label=\"Projects\" icon=\"🗂️\">\n        <us-sidebar-sub-item value=\"roadmap\">Roadmap</us-sidebar-sub-item>\n        <us-sidebar-sub-item value=\"launch\">Launch</us-sidebar-sub-item>\n      </us-sidebar-sub>\n    </us-sidebar-group>\n    <us-sidebar-group label=\"Account\">\n      <us-sidebar-item value=\"settings\" icon=\"⚙️\">Settings</us-sidebar-item>\n    </us-sidebar-group>\n  </us-sidebar-nav>\n</us-sidebar-root>"
  const el = host.querySelector('us-sidebar-root') as any
  el.value = 'inbox'
  el.addEventListener('valuechange', (event: Event) => {
    const e = (event as CustomEvent).detail
    log(root, `Opened ${e.value}`)
  })
  root.append(...host.childNodes)
}
