// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTourParts } from '@registry/web/tour-parts'
import { log } from '../../components/web/log'
import { tourSteps } from '../items'

export function mount(root: HTMLElement) {
  defineTourParts()
  const host = document.createElement('div')
  host.innerHTML = "<us-tour-root>\n  <div class=\"tour-demo\"><span class=\"tour-demo-logo\">◆</span><span class=\"tour-demo-search\">Search…</span><button class=\"tour-demo-new\" type=\"button\">+ New</button><span class=\"tour-demo-avatar\" data-who=\"ada\"></span><span class=\"tour-demo-grid\"><i></i><i></i><i></i></span></div>\n  <us-tour-start>Show me around</us-tour-start>\n  <us-tour-popup>\n    <us-tour-title></us-tour-title>\n    <us-tour-description></us-tour-description>\n    <us-tour-actions>\n      <us-tour-count></us-tour-count>\n      <us-tour-skip></us-tour-skip>\n      <us-tour-back></us-tour-back>\n      <us-tour-next>Continue</us-tour-next>\n    </us-tour-actions>\n  </us-tour-popup>\n</us-tour-root>"
  const el = host.querySelector('us-tour-root') as any
  el.steps = tourSteps
  el.addEventListener('finish', (event: Event) => {
    const e = (event as CustomEvent).detail
    log(root, e.completed ? 'Tour finished' : 'Tour skipped')
  })
  root.append(...host.childNodes)
}
