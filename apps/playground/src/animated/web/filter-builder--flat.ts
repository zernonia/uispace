// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFilterBuilder, type FilterBuilderElement } from '@registry/web/filter-builder'
import { log } from '../../components/web/log'
import { filterFields, filterStart, filterFlat } from '../items'

export function mount(root: HTMLElement) {
  defineFilterBuilder()

  const el = document.createElement('us-filter-builder') as FilterBuilderElement
  const apply = () => {
    el.fields = filterFields
    el.value = filterFlat
    el.depth = 1
  }
  apply()

  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.count} rules, joined by ${e.value.join}`)
  })
  root.append(el)
}
