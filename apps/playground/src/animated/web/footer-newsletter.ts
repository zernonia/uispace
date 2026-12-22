// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFooterNewsletter, type FooterNewsletterElement } from '@registry/web/footer-newsletter'
import { log } from '../../components/web/log'
import { newsletterColumns } from '../items'

export function mount(root: HTMLElement) {
  defineFooterNewsletter()

  const el = document.createElement('us-footer-newsletter') as FooterNewsletterElement
  const apply = () => {
    el.brand = 'uispace'
    el.tagline = 'Motion-first components for every framework.'
    el.columns = newsletterColumns
    el.note = 'Made in Kuala Lumpur'
    el.heading = 'Get the monthly drop'
    el.text = 'New components, blocks and the stories behind them. One email a month.'
  }
  apply()

  el.addEventListener('subscribe', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Subscribed ${e.email}`)
  })
  el.addEventListener('navigate', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Go to ${e.label}`)
  })
  root.append(el)
}
