// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineExpandingCard, type ExpandingCardElement } from '@registry/web/expanding-card'
import { log } from '../../components/web/log'
import { dayTrips, mapTrips } from '../items'

export function mount(root: HTMLElement) {
  defineExpandingCard()

  const el = document.createElement('us-expanding-card') as ExpandingCardElement
  const apply = () => {
    el.items = mapTrips
    el.label = 'Day trips'
  }
  apply()
  el.renderDetail = (item: any) => {
    const node = document.createElement('div')
    node.style.display = 'contents'
    node.innerHTML = `<p>${item.text}</p><p>Leaves from Halden at 7:40, back by six. Bring a jumper.</p><button type="button" data-slot="button" data-variant="solid">Save a seat</button>`
    return node
  }
  el.addEventListener('openchange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.open ? "Opened" : "Closed"} ${e.item.title}`)
  })
  root.append(el)
}
