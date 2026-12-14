// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBadge, type BadgeElement } from '@registry/web/badge'
import { cycle, badgeVariants } from '../items'

export function mount(root: HTMLElement) {
  defineBadge()
  let variant = 'solid'
  const el = document.createElement('us-badge') as BadgeElement
  el.innerHTML = "<span>New</span>"
  const apply = () => {
    el.variant = variant
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Next variant"
  b0.addEventListener('click', () => {
    variant = cycle(badgeVariants, variant)
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-badge"
  scene.innerHTML = "<div class=\"scene-head\"><b>v2.4 · Twenty new blocks</b><small>Released today by Ava Lim</small></div><i data-demo-here></i><p class=\"scene-text\">Pricing sliders, cookie notices and sign-up steps, all in six frameworks.</p>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
