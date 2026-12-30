// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// The file upload as parts: holds the files and their uploads, hands over each one (`add`) and reports each one sent (`upload`). Without a Dropzone, files can be dropped anywhere inside it.
// <us-file-upload-root>: set `accept`, `maxMb`, `hint`, `send` as properties, listen for "add", "upload" (the event's detail); children fill the content.
import { createFileUpload, type SendFile } from '@uispace/core/file-upload'
import { attr, slotted } from '@uispace/web/render'

export class FileUploadRootElement extends HTMLElement {

  #given?: Node[]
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

  /** Shared with the parts inside. */
  get controller() { return this.#controller }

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
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "file-upload")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('span')
    n1.style.display = 'contents'
    const n1given = slotted(given, 'default')
    const n1render = n1given.length ? () => n1given : undefined
    if (!n1render) (() => {

      n1.append()
      return () => {
      }
    })()
    if (n1render) n1.append(...[n1render()].flat())
    n0.append(n1)
    const n2 = document.createElement('input')
    n2.setAttribute('type', "file")
    n2.setAttribute('multiple', "")
    n2.setAttribute('hidden', "")
    n2.setAttribute('data-slot', "file-upload-input")
    n2.setAttribute('tabindex', "-1")
    n0.append(n2)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      attr(n2, 'accept', state.accept)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    // Once the parts inside have connected and drawn themselves.
    Reflect.set(root, Symbol.for('uispace'), { name: 'file-upload', controller: controller, agent: {'actions':{'remove':'Remove a file from the list: pass its id.'}} })
    queueMicrotask(() => controller.mount(root))
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFileUploadRoot(tag = 'us-file-upload-root') {
  if (!customElements.get(tag)) customElements.define(tag, FileUploadRootElement)
}
