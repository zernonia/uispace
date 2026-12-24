// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTour, type TourElement } from '@registry/web/tour'
import { log } from '../../components/web/log'
import { tourSteps } from '../items'

export function mount(root: HTMLElement) {
  defineTour()

  const el = document.createElement('us-tour') as TourElement
  el.innerHTML = "<div class=\"tour-demo\"><span class=\"tour-demo-logo\">◆</span><span class=\"tour-demo-search\">Search…</span><button class=\"tour-demo-new\" type=\"button\">+ New</button><span class=\"tour-demo-avatar\" data-who=\"ada\"></span><span class=\"tour-demo-grid\"><i></i><i></i><i></i></span></div>"
  const apply = () => {
    el.steps = tourSteps
  }
  apply()

  el.addEventListener('finish', (event) => {
    const e = (event as CustomEvent).detail
    log(root, e.completed ? 'Tour finished' : 'Tour skipped')
  })
  root.append(el)
}
