// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSeatPicker, type SeatPickerElement } from '@registry/web/seat-picker'
import { log } from '../../components/web/log'
import { cinemaRows, cinemaKinds, cinemaTaken } from '../items'

export function mount(root: HTMLElement) {
  defineSeatPicker()

  const el = document.createElement('us-seat-picker') as SeatPickerElement
  const apply = () => {
    el.heading = 'Saturday, 20:30'
    el.subheading = 'The Lighthouse Keeper, screen two. Subtitled.'
    el.rows = cinemaRows
    el.kinds = cinemaKinds
    el.taken = cinemaTaken
    el.currency = 'EUR'
    el.stage = 'Screen'
    el.cta = 'Book these seats'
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
