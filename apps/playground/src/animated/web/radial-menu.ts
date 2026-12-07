// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRadialMenu, type RadialMenuElement } from '@registry/web/radial-menu'
import { log } from '../../components/web/log'
import { actions } from '../items'

export function mount(root: HTMLElement) {
  defineRadialMenu()

  const el = document.createElement('uv-radial-menu') as RadialMenuElement
  const apply = () => {
    el.items = actions
  }
  apply()
  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.item.label}`)
  })
  root.append(el)
}
