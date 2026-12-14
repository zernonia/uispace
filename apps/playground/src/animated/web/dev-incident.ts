// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDevIncident, type DevIncidentElement } from '@registry/web/dev-incident'
import { log } from '../../components/web/log'
import { incidentSteps, incidentLines, incidentResponders, incidentUpdates } from '../items'

export function mount(root: HTMLElement) {
  defineDevIncident()

  const el = document.createElement('us-dev-incident') as DevIncidentElement
  const apply = () => {
    el.heading = 'Incident'
    el.subheading = 'Investigating since 09:12.'
    el.title = 'Elevated API errors in eu-west'
    el.steps = incidentSteps
    el.current = 1
    el.lines = incidentLines
    el.responders = incidentResponders
    el.updates = incidentUpdates
  }
  apply()

  el.addEventListener('resolve', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Resolved: ${e.title}`)
  })
  root.append(el)
}
