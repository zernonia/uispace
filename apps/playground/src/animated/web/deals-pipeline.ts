// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDealsPipeline, type DealsPipelineElement } from '@registry/web/deals-pipeline'
import { log } from '../../components/web/log'
import { deals } from '../items'

export function mount(root: HTMLElement) {
  defineDealsPipeline()

  const el = document.createElement('us-deals-pipeline') as DealsPipelineElement
  const apply = () => {
    el.heading = 'Pipeline'
    el.subheading = 'Every open and won deal this quarter.'
    el.deals = deals
  }
  apply()

  el.addEventListener('filter', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Owner: ${e.owner}`)
  })
  root.append(el)
}
