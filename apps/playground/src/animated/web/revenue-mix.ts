// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRevenueMix, type RevenueMixElement } from '@registry/web/revenue-mix'
import { log } from '../../components/web/log'
import { mixViews } from '../items'

export function mount(root: HTMLElement) {
  defineRevenueMix()

  const el = document.createElement('us-revenue-mix') as RevenueMixElement
  const apply = () => {
    el.heading = 'Where the money comes from'
    el.subheading = 'Switch between products and regions.'
    el.views = mixViews
  }
  apply()

  el.addEventListener('viewchange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `View: ${e.view}`)
  })
  root.append(el)
}
