import { defineAurora } from '@registry/web/aurora'

export function mount(root: HTMLElement) {
  defineAurora()
  root.innerHTML = `<uv-aurora><h3 class="aurora-title">Ship motion everywhere</h3><p class="aurora-copy">One component, six frameworks.</p></uv-aurora>`
}
