// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that opens the file chooser. Its children are its label.
// <us-file-upload-trigger>: a part of <us-file-upload-root>, which it shares the controller with; children fill the content.
import { slotted } from '@uispace/web/render'
import type { FileUploadRootElement } from './file-upload-root'

export class FileUploadTriggerElement extends HTMLElement {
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
    const n0 = document.createElement('button')
    n0.setAttribute('type', "button")
    n0.setAttribute('data-slot', "file-upload-browse")
    n0.addEventListener('click', () => controller.browse())
    const n1 = document.createElement('span')
    n1.style.display = 'contents'
    const n1given = slotted(given, 'default')
    const n1render = n1given.length ? () => n1given : undefined
    if (!n1render) (() => {
      const n2 = document.createTextNode("Browse files")
      n1.append(n2)
      return () => {
      }
    })()
    if (n1render) n1.append(...[n1render()].flat())
    n0.append(n1)
    const update = () => {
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

export function defineFileUploadTrigger(tag = 'us-file-upload-trigger') {
  if (!customElements.get(tag)) customElements.define(tag, FileUploadTriggerElement)
}
