// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCtaCountdown, type CtaCountdownElement } from '@registry/web/cta-countdown'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineCtaCountdown()

  const el = document.createElement('us-cta-countdown') as CtaCountdownElement
  const apply = () => {
    el.title = 'uispace 2.0 launches soon'
    el.subtitle = 'Forty new blocks and a page builder. Get a reminder when it’s out.'
    el.until = '2026-01-01'
    el.button = 'See what’s new'
  }
  apply()

  el.addEventListener('action', (event) => {
    const e = (event as CustomEvent).detail
    log(root, e.live ? 'Open the launch' : 'Reminder set')
  })
  root.append(el)
}
