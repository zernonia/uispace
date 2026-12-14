// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineUptimeMonitor, type UptimeMonitorElement } from '@registry/web/uptime-monitor'
import { log } from '../../components/web/log'
import { edgeRegions } from '../items'

export function mount(root: HTMLElement) {
  defineUptimeMonitor()

  const el = document.createElement('us-uptime-monitor') as UptimeMonitorElement
  const apply = () => {
    el.heading = 'Edge network status'
    el.subheading = 'Every location, its health and how fast it answers.'
    el.regions = edgeRegions
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Location: ${e.id}`)
  })
  root.append(el)
}
