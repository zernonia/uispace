// Generated from registry/split-flap/split-flap.spec.mjs: edit the spec, then run `pnpm generate`.
// An old station departures board: every letter falls through the ones before it until it finds its own.
// <us-split-flap>: set `lines`, `columns`, `speed`, `label` as properties, listen for "settle" (the event's detail).
import { createSplitFlap } from '@uispace/core/split-flap'
import { attr, keyed, text } from '@uispace/web/render'

export class SplitFlapElement extends HTMLElement {

  #controller = createSplitFlap({
    lines: [] as string[],
    columns: undefined,
    speed: undefined,
    label: undefined,
    onSettle: (detail) => this.dispatchEvent(new CustomEvent('settle', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #lines: string[] = [] as string[]
  get lines(): string[] { return this.#lines }
  set lines(value: string[]) {
    this.#lines = value
    this.#controller.setLines(value)
  }

  #columns?: number
  get columns(): number | undefined { return this.#columns }
  set columns(value: number | undefined) {
    this.#columns = value
    this.#controller.setColumns(value)
  }

  #speed?: number
  get speed(): number | undefined { return this.#speed }
  set speed(value: number | undefined) {
    this.#speed = value
    this.#controller.setSpeed(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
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
    n0.setAttribute('data-slot', "split-flap")
    n0.setAttribute('role', "group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('p')
    n1.setAttribute('data-slot', "sr-only")
    n1.setAttribute('aria-live', "polite")
    const n2 = document.createTextNode('')
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createComment('each')
    const n3list = keyed(n3, (r: any) => r.id, (r: any) => {
      const n4 = document.createElement('div')
      n4.setAttribute('data-slot', "split-flap-row")
      n4.setAttribute('aria-hidden', "true")
      const n5 = document.createComment('each')
      const n5list = keyed(n5, (c: any) => c.id, (c: any) => {
        const n6 = document.createElement('span')
        n6.setAttribute('data-slot', "split-flap-cell")
        const n7 = document.createElement('i')
        n7.setAttribute('data-half', "top")
        n6.append(n7)
        const n8 = document.createElement('i')
        n8.setAttribute('data-half', "bottom")
        n6.append(n8)
        const n9 = document.createElement('i')
        n9.setAttribute('data-half', "top")
        n9.setAttribute('data-leaf', "fall")
        n6.append(n9)
        const n10 = document.createElement('i')
        n10.setAttribute('data-half', "bottom")
        n10.setAttribute('data-leaf', "land")
        n6.append(n10)
        const update = (next: any) => {
          c = next
          attr(n6, 'data-cell', c.id)
        }
        update(c)
        return { node: n6, update }
      })
      n4.append(n5)
      const update = (next: any) => {
        r = next
        n5list(r.cells)
      }
      update(r)
      return { node: n4, update }
    })
    n0.append(n3)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--cols', text(state.columns))
      n2.data = text(state.text)
      n3list(state.rows)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'split-flap', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSplitFlap(tag = 'us-split-flap') {
  if (!customElements.get(tag)) customElements.define(tag, SplitFlapElement)
}
