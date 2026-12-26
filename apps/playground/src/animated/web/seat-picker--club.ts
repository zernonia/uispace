// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSeatPicker, type SeatPickerElement } from '@registry/web/seat-picker'
import { log } from '../../components/web/log'
import { cinemaRows, cinemaKinds, cinemaTaken, jazzRows, jazzKinds, jazzTaken } from '../items'

export function mount(root: HTMLElement) {
  defineSeatPicker()

  const el = document.createElement('us-seat-picker') as SeatPickerElement
  const apply = () => {
    el.heading = 'Late set, 22:00'
    el.subheading = 'Trio in the cellar. Doors at nine.'
    el.rows = jazzRows
    el.kinds = jazzKinds
    el.taken = jazzTaken
    el.currency = 'EUR'
    el.stage = 'Screen'
    el.cta = 'Book these seats'
    el.max = 4
    el.curve = 0
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.seats.join(", ") || "None"}: €${e.total}`)
  })
  el.addEventListener('book', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Booked ${e.seats.join(", ")}`)
  })
  root.append(el)
}
