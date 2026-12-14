// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// The files, each with its progress, its status and a remove button.
// <us-file-upload-list>: a part of <us-file-upload-root>, which it shares the controller with.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { FileUploadRootElement } from './file-upload-root'

export class FileUploadListElement extends HTMLElement {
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
    const n0 = document.createComment('if')
    const n0show = toggle(n0, () => {
      const n1 = document.createElement('ul')
      n1.setAttribute('data-slot', "file-upload-list")
      n1.setAttribute('aria-live', "polite")
      const n2 = document.createComment('each')
      const n2list = keyed(n2, (f: any) => f.id, (f: any) => {
        const n3 = document.createElement('li')
        n3.setAttribute('data-slot', "file-upload-file")
        const n4 = document.createElement('span')
        n4.setAttribute('data-slot', "file-upload-glyph")
        n4.setAttribute('aria-hidden', "true")
        n3.append(n4)
        const n5 = document.createElement('span')
        n5.setAttribute('data-slot', "file-upload-name")
        const n6 = document.createElement('b')
        const n7 = document.createTextNode('')
        n6.append(n7)
        n5.append(n6)
        const n8 = document.createElement('small')
        const n9 = document.createTextNode('')
        n8.append(n9)
        const n10 = document.createTextNode(" · ")
        n8.append(n10)
        const n11 = document.createTextNode('')
        n8.append(n11)
        n5.append(n8)
        n3.append(n5)
        const n12 = document.createElement('span')
        n12.setAttribute('data-slot', "file-upload-bar")
        n12.setAttribute('aria-hidden', "true")
        n3.append(n12)
        const n13 = document.createElement('button')
        n13.setAttribute('type', "button")
        n13.setAttribute('data-slot', "file-upload-remove")
        n13.setAttribute('aria-label', "Remove")
        n13.addEventListener('click', () => controller.remove(f.id))
        const n14 = document.createTextNode("×")
        n13.append(n14)
        n3.append(n13)
        const update = (next: any) => {
          f = next
          attr(n3, 'data-status', f.status)
          n3.style.setProperty('--pct', text(f.pct))
          n3.style.setProperty('--i', text(f.i))
          n7.data = text(f.name)
          n9.data = text(f.size)
          n11.data = text(f.note)
        }
        update(f)
        return { node: n3, update }
      })
      n1.append(n2)
      return { nodes: [n1], update: () => {
        n2list(state.files)
      } }
    }, undefined)
    const update = () => {
      state = controller.getState()
      n0show(Boolean(state.any))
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

export function defineFileUploadList(tag = 'us-file-upload-list') {
  if (!customElements.get(tag)) customElements.define(tag, FileUploadListElement)
}
