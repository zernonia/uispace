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
  scene.innerHTML = "<i data-demo-here></i><img class=\"scene-wide\" alt=\"\" src=\"https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&amp;fit=crop&amp;w=720&amp;h=300&amp;q=75\" /><b class=\"scene-title\">Kyoto</b><p class=\"scene-text\">Temples, tea houses and the best maples in Japan.</p>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
