// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSkeleton, type SkeletonElement } from '@registry/web/skeleton'

export function mount(root: HTMLElement) {
  defineSkeleton()
  let loading = true
  const el = document.createElement('us-skeleton') as SkeletonElement
  el.innerHTML = "<div class=\"skeleton-demo\"><span class=\"skeleton-demo-avatar\" data-who=\"maya\"></span><div><b>Maya Chen</b><p>Back from Kyoto with 900 photos and one very full suitcase.</p></div></div>"
  const apply = () => {
    el.loading = loading
    el.lines = 2
    el.avatar = false
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Toggle loading"
  b0.addEventListener('click', () => {
    loading = !loading
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-steps"
  scene.innerHTML = "<i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
