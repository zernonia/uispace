import { createToastStore } from '@uiverse/core/toaster'
import { defineToaster, type ToasterElement } from '@registry/web/toaster'
import { nextToast } from '../items'

export function mount(root: HTMLElement) {
  defineToaster()
  const store = createToastStore()
  root.innerHTML = `<div class="toast-demo"><div data-slot="controls"><button type="button">Show a toast</button></div><uv-toaster></uv-toaster></div>`
  ;(root.querySelector('uv-toaster') as ToasterElement).store = store
  root.querySelector('button')!.addEventListener('click', () => store.toast(nextToast()))
}
