// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineContextMenu, type ContextMenuElement } from '@registry/web/context-menu'
import { log } from '../../components/web/log'
import { menuItems } from '../items'

export function mount(root: HTMLElement) {
  defineContextMenu()

  const el = document.createElement('us-context-menu') as ContextMenuElement
  el.innerHTML = "<div class=\"context-demo\"><span class=\"context-demo-file\">PDF</span><b>Q3 roadmap.pdf</b><small>2.4 MB · right-click for actions</small></div>"
  const apply = () => {
    el.items = menuItems
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Chose ${e.item.label}`)
  })
  root.append(el)
}
