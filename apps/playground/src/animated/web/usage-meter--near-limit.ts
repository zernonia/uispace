// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineUsageMeter, type UsageMeterElement } from '@registry/web/usage-meter'
import { log } from '../../components/web/log'
import { usage, usageHigh } from '../items'

export function mount(root: HTMLElement) {
  defineUsageMeter()

  const el = document.createElement('us-usage-meter') as UsageMeterElement
  const apply = () => {
    el.items = usageHigh
    el.plan = 'Free plan'
    el.resets = 'Resets in 2 days'
  }
  apply()

  el.addEventListener('upgrade', (event) => {
    const e = (event as CustomEvent).detail
    log(root, 'Upgrade clicked')
  })
  root.append(el)
}
