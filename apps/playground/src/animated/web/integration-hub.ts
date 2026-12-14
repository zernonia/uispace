// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineIntegrationHub, type IntegrationHubElement } from '@registry/web/integration-hub'
import { log } from '../../components/web/log'
import { hubIntegrations, beamTo } from '../items'

export function mount(root: HTMLElement) {
  defineIntegrationHub()

  const el = document.createElement('us-integration-hub') as IntegrationHubElement
  const apply = () => {
    el.heading = 'Connect your stack'
    el.subheading = 'Switch one on to see it flow.'
    el.integrations = hubIntegrations
    el.hub = 'uispace'
    el.outputs = beamTo
  }
  apply()

  el.addEventListener('toggle', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.id}: ${e.on}`)
  })
  root.append(el)
}
