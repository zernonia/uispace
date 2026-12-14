// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineQuakeWatch, type QuakeWatchElement } from '@registry/web/quake-watch'
import { log } from '../../components/web/log'
import { quakes } from '../items'

export function mount(root: HTMLElement) {
  defineQuakeWatch()

  const el = document.createElement('us-quake-watch') as QuakeWatchElement
  const apply = () => {
    el.heading = 'Earthquakes this month'
    el.subheading = 'Magnitude 4.5 and up, along the plate edges.'
    el.points = quakes
  }
  apply()

  el.addEventListener('filter', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Magnitude ${e.minimum}+`)
  })
  root.append(el)
}
