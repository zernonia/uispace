// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBreadcrumb, type BreadcrumbElement } from '@registry/web/breadcrumb'
import { crumbs } from '../items'

export function mount(root: HTMLElement) {
  defineBreadcrumb()

  const el = document.createElement('uv-breadcrumb') as BreadcrumbElement
  const apply = () => {
    el.items = crumbs
    el.max = 2
  }
  apply()

  root.append(el)
}
