// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineNavbar, type NavbarElement } from '@registry/web/navbar'
import { log } from '../../components/web/log'
import { navLinks } from '../items'

export function mount(root: HTMLElement) {
  defineNavbar()

  const el = document.createElement('us-navbar') as NavbarElement
  const apply = () => {
    el.brand = 'Northwind'
    el.links = navLinks
    el.value = 'product'
    el.cta = 'Get started'
  }
  apply()

  el.addEventListener('navigate', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Went to ${e.id}`)
  })
  root.append(el)
}
