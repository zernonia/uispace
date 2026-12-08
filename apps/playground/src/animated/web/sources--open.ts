// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSources, type SourcesElement } from '@registry/web/sources'
import { sourceLinks } from '../items'

export function mount(root: HTMLElement) {
  defineSources()

  const el = document.createElement('uv-sources') as SourcesElement
  const apply = () => {
    el.items = sourceLinks
    el.open = true
  }
  apply()

  root.append(el)
}
