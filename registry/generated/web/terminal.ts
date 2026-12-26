// Generated from registry/terminal/terminal.spec.mjs: edit the spec, then run `pnpm generate`.
// A terminal window that types out commands and prints their output line by line, with a blinking cursor.
// <us-terminal>: set `lines`, `heading` as properties, listen for  (the event's detail).
import { createTerminal, type TerminalLine } from '@uispace/core/terminal'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class TerminalElement extends HTMLElement {

  #controller = createTerminal({
    lines: [] as TerminalLine[],
    heading: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #lines: TerminalLine[] = [] as TerminalLine[]
  get lines(): TerminalLine[] { return this.#lines }
  set lines(value: TerminalLine[]) {
    this.#lines = value
    this.#controller.setLines(value)
  }

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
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
    n0.setAttribute('data-slot', "terminal")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "terminal-bar")
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "terminal-dots")
    n2.setAttribute('aria-hidden', "true")
    n1.append(n2)
    const n3 = document.createElement('span')
    n3.setAttribute('data-slot', "terminal-title")
    const n4 = document.createTextNode('')
    n3.append(n4)
    n1.append(n3)
    const n5 = document.createElement('button')
    n5.setAttribute('type', "button")
    n5.setAttribute('data-slot', "terminal-replay")
    n5.setAttribute('aria-label', "Replay")
    n5.addEventListener('click', () => controller.replay())
    const n6 = document.createTextNode("↻")
    n5.append(n6)
    n1.append(n5)
    n0.append(n1)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "terminal-body")
    n7.setAttribute('role', "log")
    n7.setAttribute('aria-live', "polite")
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (row: any) => row.id, (row: any) => {
      const n9 = document.createElement('div')
      n9.setAttribute('data-slot', "terminal-line")
      const n10 = document.createTextNode('')
      n9.append(n10)
      const update = (next: any) => {
        row = next
        attr(n9, 'data-kind', row.kind)
        attr(n9, 'data-typing', row.typing ? '' : undefined)
        n10.data = text(row.text)
      }
      update(row)
      return { node: n9, update }
    })
    n7.append(n8)
    const n11 = document.createComment('if')
    const n11show = toggle(n11, () => {
      const n12 = document.createElement('div')
      n12.setAttribute('data-slot', "terminal-line")
      n12.setAttribute('data-kind', "command")
      n12.setAttribute('data-typing', "")
      return { nodes: [n12], update: () => {
      } }
    }, undefined)
    n7.append(n11)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-done', state.done ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n4.data = text(state.title)
      n8list(state.rows)
      n11show(Boolean(state.done))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'terminal', controller: controller, agent: {'actions':{'replay':'Play the terminal session again from the start.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineTerminal(tag = 'us-terminal') {
  if (!customElements.get(tag)) customElements.define(tag, TerminalElement)
}
