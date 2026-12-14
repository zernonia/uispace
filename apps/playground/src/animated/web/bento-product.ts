// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBentoProduct, type BentoProductElement } from '@registry/web/bento-product'
import { ledgerBento } from '../items'

export function mount(root: HTMLElement) {
  defineBentoProduct()

  const el = document.createElement('us-bento-product') as BentoProductElement
  const apply = () => {
    el.eyebrow = 'Why studios switch'
    el.title = 'Less admin. Same invoices, fewer emails.'
    el.cards = ledgerBento
  }
  apply()


  root.append(el)
}
