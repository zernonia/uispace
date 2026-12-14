// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineUptimeBars, type UptimeBarsElement } from '@registry/web/uptime-bars'
import { services, servicesGood } from '../items'

export function mount(root: HTMLElement) {
  defineUptimeBars()

  const el = document.createElement('us-uptime-bars') as UptimeBarsElement
  const apply = () => {
    el.services = servicesGood
  }
  apply()


  root.append(el)
}
