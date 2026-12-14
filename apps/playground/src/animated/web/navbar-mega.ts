// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineNavbarMega, type NavbarMegaElement } from '@registry/web/navbar-mega'
import { log } from '../../components/web/log'
import { megaMenus } from '../items'

export function mount(root: HTMLElement) {
  defineNavbarMega()

  const el = document.createElement('us-navbar-mega') as NavbarMegaElement
  const apply = () => {
    el.brand = 'uispace'
    el.menus = megaMenus
    el.links = ['Pricing', 'Blog']
    el.cta = 'Get started'
  }
  apply()

  el.addEventListener('navigate', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Go to ${e.id}`)
  })
  root.append(el)
}
