// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineQuoteCalculator, type QuoteCalculatorElement } from '@registry/web/quote-calculator'
import { log } from '../../components/web/log'
import { movingDay } from '../items'

export function mount(root: HTMLElement) {
  defineQuoteCalculator()

  const el = document.createElement('us-quote-calculator') as QuoteCalculatorElement
  const apply = () => {
    el.heading = 'What will the move cost?'
    el.subheading = 'Three questions and you know. The price we show is the price you pay.'
    el.fields = movingDay
    el.base = 120
    el.baseLabel = 'Two movers, one van'
    el.currency = 'EUR'
    el.totalLabel = 'Moving day, all in'
    el.note = 'Free to change until the day before.'
    el.cta = 'Book this move'
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `€${e.total}`)
  })
  el.addEventListener('send', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Booked for €${e.total}`)
  })
  root.append(el)
}
