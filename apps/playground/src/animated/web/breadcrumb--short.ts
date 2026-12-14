// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBreadcrumb, type BreadcrumbElement } from '@registry/web/breadcrumb'
import { crumbs } from '../items'

export function mount(root: HTMLElement) {
  defineBreadcrumb()

  const el = document.createElement('us-breadcrumb') as BreadcrumbElement
  const apply = () => {
    el.items = crumbs
    el.max = 2
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-page"
  scene.innerHTML = "<i data-demo-here></i><b class=\"scene-title\">Data table</b><p class=\"scene-text\">Sortable columns, row selection and a sticky header, in six frameworks.</p>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
