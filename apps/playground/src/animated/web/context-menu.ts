// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineContextMenu, type ContextMenuElement } from '@registry/web/context-menu'
import { log } from '../../components/web/log'
import { menuItems } from '../items'

export function mount(root: HTMLElement) {
  defineContextMenu()

  const el = document.createElement('uv-context-menu') as ContextMenuElement
  el.innerHTML = "<div class=\"context-demo\">Right-click here</div>"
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
