// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// The area files are dropped on; it lifts while they are dragged over. Its children replace the prompt.
// <us-file-upload-dropzone>: a part of <us-file-upload-root>, which it shares the controller with; children fill the content.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { FileUploadRootElement } from './file-upload-root'

export class FileUploadDropzoneElement extends HTMLElement {
  #given?: Node[]
  #unsubscribe?: () => void

  connectedCallback() {
    if (this.#unsubscribe) return
    // The controller lives on the root around this part (once the root is defined).
    const controller = this.closest<FileUploadRootElement>('us-file-upload-root')?.controller
    if (!controller) return
    // Lays out as if only its content were there, like the other frameworks' parts.
    this.style.display = 'contents'
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "file-upload-zone")
    const n1 = document.createElement('span')
    n1.style.display = 'contents'
    const n1given = slotted(given, 'default')
    const n1render = n1given.length ? () => n1given : undefined
    const n1fallback = n1render ? undefined : (() => {
      const n2 = document.createElement('span')
      n2.setAttribute('data-slot', "file-upload-icon")
      n2.setAttribute('aria-hidden', "true")
      const n3 = document.createElement('p')
      n3.setAttribute('data-slot', "file-upload-prompt")
      const n4 = document.createElement('b')
      const n5 = document.createTextNode("Drop files here")
      n4.append(n5)
      n3.append(n4)
      const n6 = document.createElement('span')
      const n7 = document.createTextNode("or")
      n6.append(n7)
      n3.append(n6)
      const n8 = document.createElement('button')
      n8.setAttribute('type', "button")
      n8.setAttribute('data-slot', "file-upload-browse")
      n8.addEventListener('click', () => controller.browse())
      const n9 = document.createTextNode("browse")
      n8.append(n9)
      n3.append(n8)
      const n10 = document.createElement('small')
      const n11 = document.createTextNode('')
      n10.append(n11)
      n1.append(n2, n3, n10)
      return () => {
        n11.data = text(state.hint)
      }
    })()
    if (n1render) n1.append(...[n1render()].flat())
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-over', state.over ? '' : undefined)
      n1fallback?.()
    }
    // Placed first, so a part that is only a condition (shown while open) has a parent to draw into.
    this.replaceChildren(n0)
    update()
    this.#unsubscribe = controller.subscribe(update)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
  }
}

export function defineFileUploadDropzone(tag = 'us-file-upload-dropzone') {
  if (!customElements.get(tag)) customElements.define(tag, FileUploadDropzoneElement)
}
