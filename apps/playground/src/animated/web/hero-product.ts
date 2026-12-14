// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHeroProduct, type HeroProductElement } from '@registry/web/hero-product'
import { log } from '../../components/web/log'
import { ledgerApp } from '../items'

export function mount(root: HTMLElement) {
  defineHeroProduct()

  const el = document.createElement('us-hero-product') as HeroProductElement
  const apply = () => {
    el.badge = 'Invoices now chase themselves'
    el.title = 'Get paid before the coffee gets cold'
    el.highlight = 'coffee gets cold'
    el.subtitle = 'Tally sends the invoice, nudges the client on day three and reconciles the payment, so the studio can get back to the work.'
    el.primary = 'Start a free month'
    el.secondary = 'See it in 90 seconds'
    el.note = 'No card. Cancel by deleting your account.'
    el.app = ledgerApp
  }
  apply()

  el.addEventListener('action', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Clicked ${e.action}`)
  })
  root.append(el)
}
