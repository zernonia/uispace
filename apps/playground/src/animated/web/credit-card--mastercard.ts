// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCreditCard, type CreditCardElement } from '@registry/web/credit-card'

export function mount(root: HTMLElement) {
  defineCreditCard()

  const el = document.createElement('us-credit-card') as CreditCardElement
  const apply = () => {
    el.number = '5555 5555 5555 4444'
    el.name = 'Ada Lovelace'
    el.expiry = '03/28'
    el.cvc = '314'
  }
  apply()


  root.append(el)
}
