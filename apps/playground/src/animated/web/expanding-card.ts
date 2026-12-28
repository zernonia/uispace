// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineExpandingCard, type ExpandingCardElement } from '@registry/web/expanding-card'
import { log } from '../../components/web/log'
import { dayTrips } from '../items'

export function mount(root: HTMLElement) {
  defineExpandingCard()

  const el = document.createElement('us-expanding-card') as ExpandingCardElement
  const apply = () => {
    el.items = dayTrips
    el.label = 'Day trips'
  }
  apply()

  el.addEventListener('openchange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.open ? "Opened" : "Closed"} ${e.item.title}`)
  })
  root.append(el)
}
