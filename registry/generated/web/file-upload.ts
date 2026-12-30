// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// A drop zone that lifts and glows as files are dragged over it; each dropped or chosen file goes up with its own progress bar and ends in a tick.
// <us-file-upload>: set `accept`, `maxMb`, `hint`, `send` as properties, listen for "add", "upload" (the event's detail).
import { createFileUpload, type SendFile } from '@uispace/core/file-upload'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class FileUploadElement extends HTMLElement {

  #controller = createFileUpload({
    accept: undefined,
    maxMb: undefined,
    hint: undefined,
    send: undefined,
    onAdd: (detail) => this.dispatchEvent(new CustomEvent('add', { detail })),
    onUpload: (detail) => this.dispatchEvent(new CustomEvent('upload', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #accept?: string
  get accept(): string | undefined { return this.#accept }
  set accept(value: string | undefined) {
    this.#accept = value
    this.#controller.setAccept(value)
  }

  #maxMb?: number
  get maxMb(): number | undefined { return this.#maxMb }
  set maxMb(value: number | undefined) {
    this.#maxMb = value
    this.#controller.setMaxMb(value)
  }

  #hint?: string
  get hint(): string | undefined { return this.#hint }
  set hint(value: string | undefined) {
    this.#hint = value
    this.#controller.setHint(value)
  }

  #send?: SendFile
  get send(): SendFile | undefined { return this.#send }
  set send(value: SendFile | undefined) {
    this.#send = value
    this.#controller.setSend(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "file-upload")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "file-upload-zone")
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "file-upload-icon")
    n2.setAttribute('aria-hidden', "true")
    n1.append(n2)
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
    n1.append(n3)
    const n10 = document.createElement('small')
    const n11 = document.createTextNode('')
    n10.append(n11)
    n1.append(n10)
    const n12 = document.createElement('input')
    n12.setAttribute('type', "file")
    n12.setAttribute('multiple', "")
    n12.setAttribute('hidden', "")
    n12.setAttribute('data-slot', "file-upload-input")
    n12.setAttribute('tabindex', "-1")
    n1.append(n12)
    n0.append(n1)
    const n13 = document.createComment('if')
    const n13show = toggle(n13, () => {
      const n14 = document.createElement('ul')
      n14.setAttribute('data-slot', "file-upload-list")
      n14.setAttribute('aria-live', "polite")
      const n15 = document.createComment('each')
      const n15list = keyed(n15, (f: any) => f.id, (f: any) => {
        const n16 = document.createElement('li')
        n16.setAttribute('data-slot', "file-upload-file")
        const n17 = document.createElement('span')
        n17.setAttribute('data-slot', "file-upload-glyph")
        n17.setAttribute('aria-hidden', "true")
        n16.append(n17)
        const n18 = document.createElement('span')
        n18.setAttribute('data-slot', "file-upload-name")
        const n19 = document.createElement('b')
        const n20 = document.createTextNode('')
        n19.append(n20)
        n18.append(n19)
        const n21 = document.createElement('small')
        const n22 = document.createTextNode('')
        n21.append(n22)
        const n23 = document.createTextNode(" · ")
        n21.append(n23)
        const n24 = document.createTextNode('')
        n21.append(n24)
        n18.append(n21)
        n16.append(n18)
        const n25 = document.createElement('span')
        n25.setAttribute('data-slot', "file-upload-bar")
        n25.setAttribute('aria-hidden', "true")
        n16.append(n25)
        const n26 = document.createElement('button')
        n26.setAttribute('type', "button")
        n26.setAttribute('data-slot', "file-upload-remove")
        n26.setAttribute('aria-label', "Remove")
        n26.addEventListener('click', () => controller.remove(f.id))
        const n27 = document.createTextNode("×")
        n26.append(n27)
        n16.append(n26)
        const update = (next: any) => {
          f = next
          attr(n16, 'data-status', f.status)
          n16.style.setProperty('--pct', text(f.pct))
          n16.style.setProperty('--i', text(f.i))
          n20.data = text(f.name)
          n22.data = text(f.size)
          n24.data = text(f.note)
        }
        update(f)
        return { node: n16, update }
      })
      n14.append(n15)
      return { nodes: [n14], update: () => {
        n15list(state.files)
      } }
    }, undefined)
    n0.append(n13)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'data-over', state.over ? '' : undefined)
      n11.data = text(state.hint)
      attr(n12, 'accept', state.accept)
      n13show(Boolean(state.any))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'file-upload', controller: controller, agent: {'actions':{'remove':'Remove a file from the list: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFileUpload(tag = 'us-file-upload') {
  if (!customElements.get(tag)) customElements.define(tag, FileUploadElement)
}
