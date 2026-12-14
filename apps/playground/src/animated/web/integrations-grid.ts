// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineIntegrationsGrid, type IntegrationsGridElement } from '@registry/web/integrations-grid'
import { log } from '../../components/web/log'
import { integrations } from '../items'

export function mount(root: HTMLElement) {
  defineIntegrationsGrid()

  const el = document.createElement('us-integrations-grid') as IntegrationsGridElement
  const apply = () => {
    el.title = 'Works with your stack'
    el.subtitle = 'Connect the tools your team already uses.'
    el.items = integrations
  }
  apply()

  el.addEventListener('connect', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.connected ? "Connected" : "Disconnected"} ${e.id}`)
  })
  root.append(el)
}
