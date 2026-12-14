// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSkeleton, type SkeletonElement } from '@registry/web/skeleton'

export function mount(root: HTMLElement) {
  defineSkeleton()
  let loading = true
  const el = document.createElement('us-skeleton') as SkeletonElement
  el.innerHTML = "<div class=\"skeleton-demo\"><span class=\"skeleton-demo-avatar\">Z</span><div><b>zernonia</b><p>Shipped 20 more Pro scenes today.</p></div></div>"
  const apply = () => {
    el.loading = loading
    el.lines = 5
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
  root.append(stack)
}
