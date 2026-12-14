// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCreditCard, type CreditCardElement } from '@registry/web/credit-card'

export function mount(root: HTMLElement) {
  defineCreditCard()

  const el = document.createElement('us-credit-card') as CreditCardElement
  const apply = () => {
    el.number = '4242 4242 4242 4242'
    el.name = 'Zernonia'
    el.expiry = '12/29'
    el.cvc = '314'
    el.flipped = true
  }
  apply()


  root.append(el)
}
