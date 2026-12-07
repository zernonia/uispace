// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineExpandingSearch, type ExpandingSearchElement } from '@registry/web/expanding-search'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineExpandingSearch()

  const el = document.createElement('uv-expanding-search') as ExpandingSearchElement
  const apply = () => {
    // no props
  }
  apply()
  el.addEventListener('query', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Searching for “${e.query}”`)
  })
  root.append(el)
}
