// Generated from registry/sheet/sheet.spec.mjs: edit the spec, then run `pnpm generate`.
// A bottom sheet with snap points: drag or flick it between them, it rubber-bands past the ends, and its content scrolls only once it is fully open. Its handle is a button for the keyboard, Escape closes it and focus moves in and back.
// <us-sheet>: set `snaps`, `snap` as properties, listen for "snapchange" (the event's detail); children fill the content.
import { createSheet } from '@uispace/core/sheet'
import { attr, slotted } from '@uispace/web/render'

export class SheetElement extends HTMLElement {

  #given?: Node[]
  #controller = createSheet({
    snaps: undefined,
    snap: undefined,
    onSnapChange: (detail) => this.dispatchEvent(new CustomEvent('snapchange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #snaps?: number[]
  get snaps(): number[] | undefined { return this.#snaps }
  set snaps(value: number[] | undefined) {
    this.#snaps = value
    this.#controller.setSnaps(value)
  }

  #snap?: number
  get snap(): number | undefined { return this.#snap }
  set snap(value: number | undefined) {
    this.#snap = value
    this.#controller.setSnap(value)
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
    n0.setAttribute('data-slot', "sheet")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "sheet-backdrop")
    n0.append(n1)
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "sheet-panel")
    n2.setAttribute('role', "dialog")
    n2.setAttribute('aria-modal', "false")
    n2.setAttribute('aria-label', "Sheet")
    const n3 = document.createElement('button')
    n3.setAttribute('type', "button")
    n3.setAttribute('data-slot', "sheet-handle")
    n3.setAttribute('aria-label', "Resize sheet")
    n3.setAttribute('aria-keyshortcuts', "ArrowUp ArrowDown Home End")
    n2.append(n3)
    const n4 = document.createElement('div')
    n4.setAttribute('data-slot', "sheet-content")
    n4.setAttribute('data-sheet-scroll', "")
    const n5 = document.createElement('span')
    n5.style.display = 'contents'
    const n5given = slotted(given, 'default')
    const n5render = n5given.length ? () => n5given : undefined
    if (!n5render) (() => {

      n5.append()
      return () => {
      }
    })()
    if (n5render) n5.append(...[n5render()].flat())
    n4.append(n5)
    n2.append(n4)
    n0.append(n2)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-snap', state.snap)
      attr(n0, 'class', (this.className || undefined))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'sheet', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSheet(tag = 'us-sheet') {
  if (!customElements.get(tag)) customElements.define(tag, SheetElement)
}
