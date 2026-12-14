// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCtaBanner, type CtaBannerElement } from '@registry/web/cta-banner'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineCtaBanner()

  const el = document.createElement('us-cta-banner') as CtaBannerElement
  const apply = () => {
    el.title = 'Ship motion you’re proud of'
    el.subtitle = 'Start with the open components today. Copy a block, change the words, ship it.'
    el.primary = 'Start building'
    el.secondary = 'Talk to us'
  }
  apply()

  el.addEventListener('action', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Clicked ${e.action}`)
  })
  root.append(el)
}
