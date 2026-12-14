// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineContextMenuParts } from '@registry/web/context-menu-parts'
import { log } from '../../components/web/log'
import { menuItems } from '../items'

export function mount(root: HTMLElement) {
  defineContextMenuParts()
  const host = document.createElement('div')
  host.innerHTML = "<us-context-menu-root>\n  <us-context-menu-target><div class=\"context-demo\"><span class=\"context-demo-file\">FIG</span><b>Homepage hero.fig</b><small>8.1 MB · right-click for actions</small></div></us-context-menu-target>\n  <us-context-menu-content>\n    <us-context-menu-item value=\"open\">\n      Open\n      <us-context-menu-shortcut>⏎</us-context-menu-shortcut>\n    </us-context-menu-item>\n    <us-context-menu-item value=\"duplicate\">\n      Duplicate\n      <us-context-menu-shortcut>⌘D</us-context-menu-shortcut>\n    </us-context-menu-item>\n    <us-context-menu-item value=\"share\" disabled>Share (offline)</us-context-menu-item>\n    <us-context-menu-separator></us-context-menu-separator>\n    <us-context-menu-item value=\"delete\" danger>\n      Delete\n      <us-context-menu-shortcut>⌫</us-context-menu-shortcut>\n    </us-context-menu-item>\n  </us-context-menu-content>\n</us-context-menu-root>"
  const el = host.querySelector('us-context-menu-root') as any

  el.addEventListener('select', (event: Event) => {
    const e = (event as CustomEvent).detail
    log(root, `Chose ${e.item.id}`)
  })
  root.append(...host.childNodes)
}
