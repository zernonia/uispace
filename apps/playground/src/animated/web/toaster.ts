import { createToastStore } from '@uispace/core/toaster'
import { defineToaster, type ToasterElement } from '@registry/web/toaster'
import { nextToast } from '../items'

export function mount(root: HTMLElement) {
  defineToaster()
  const store = createToastStore()
  root.innerHTML = `<div class="toast-demo"><div data-slot="controls"><button type="button">Show a toast</button></div><us-toaster></us-toaster></div>`
  ;(root.querySelector('us-toaster') as ToasterElement).store = store
  root.querySelector('button')!.addEventListener('click', () => store.toast(nextToast()))
}
