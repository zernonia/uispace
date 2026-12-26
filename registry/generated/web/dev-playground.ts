// Generated from registry/dev-playground/dev-playground.spec.mjs: edit the spec, then run `pnpm generate`.
// A code playground: the file beside a terminal; Run plays the output into the terminal.
// <us-dev-playground>: set `heading`, `subheading`, `code`, `filename`, `output` as properties, listen for "run" (the event's detail).
import { createDevPlayground, type TerminalLine } from '@uispace/core/blocks/dev-playground'
import { attr, text, toggle } from '@uispace/web/render'
import { defineCodeBlock } from './code-block'
import { defineTerminal } from './terminal'

export class DevPlaygroundElement extends HTMLElement {

  #controller = createDevPlayground({
    heading: undefined,
    subheading: undefined,
    code: undefined as unknown as string,
    filename: undefined,
    output: [] as TerminalLine[],
    onRun: (detail) => this.dispatchEvent(new CustomEvent('run', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #code: string = undefined as unknown as string
  get code(): string { return this.#code }
  set code(value: string) {
    this.#code = value
    this.#controller.setCode(value)
  }

  #filename?: string
  get filename(): string | undefined { return this.#filename }
  set filename(value: string | undefined) {
    this.#filename = value
    this.#controller.setFilename(value)
  }

  #output: TerminalLine[] = [] as TerminalLine[]
  get output(): TerminalLine[] { return this.#output }
  set output(value: TerminalLine[]) {
    this.#output = value
    this.#controller.setOutput(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineCodeBlock()
    defineTerminal()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "dev-playground")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('header')
      n2.setAttribute('data-slot', "block-head")
      const n3 = document.createElement('h2')
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createElement('p')
      const n6 = document.createTextNode('')
      n5.append(n6)
      n2.append(n5)
      return { nodes: [n2], update: () => {
        n4.data = text(state.heading)
        n6.data = text(state.subheading)
      } }
    }, undefined)
    n0.append(n1)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "dev-playground-grid")
    const n8 = document.createElement('article')
    n8.setAttribute('data-slot', "block-panel")
    n8.setAttribute('data-panel', "code")
    const n9 = document.createElement('header')
    n9.setAttribute('data-slot', "block-panel-head")
    const n10 = document.createElement('h3')
    const n11 = document.createTextNode("Editor")
    n10.append(n11)
    n9.append(n10)
    const n12 = document.createElement('button')
    n12.setAttribute('type', "button")
    n12.setAttribute('data-slot', "button")
    n12.setAttribute('data-variant', "solid")
    n12.addEventListener('click', () => controller.run())
    const n13 = document.createTextNode('')
    n12.append(n13)
    n9.append(n12)
    n8.append(n9)
    const n14 = document.createElement('us-code-block') as any
    n8.append(n14)
    n7.append(n8)
    const n15 = document.createElement('article')
    n15.setAttribute('data-slot', "block-panel")
    n15.setAttribute('data-panel', "output")
    const n16 = document.createElement('header')
    n16.setAttribute('data-slot', "block-panel-head")
    const n17 = document.createElement('h3')
    const n18 = document.createTextNode("Output")
    n17.append(n18)
    n16.append(n17)
    n15.append(n16)
    const n19 = document.createElement('us-terminal') as any
    n19.heading = "zsh — playground"
    n15.append(n19)
    const n20 = document.createComment('if')
    const n20show = toggle(n20, () => {
      const n21 = document.createElement('p')
      n21.setAttribute('data-slot', "block-note")
      const n22 = document.createTextNode("Press Run to see the output.")
      n21.append(n22)
      return { nodes: [n21], update: () => {
      } }
    }, undefined)
    n15.append(n20)
    n7.append(n15)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n12.toggleAttribute('disabled', Boolean(state.running))
      n13.data = text(state.runLabel)
      if (n14.code !== (state.code)) n14.code = state.code
      if (n14.filename !== (state.filename)) n14.filename = state.filename
      if (n19.lines !== (state.lines)) n19.lines = state.lines
      n20show(Boolean(state.empty))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'dev-playground', controller: controller, agent: {'actions':{'run':'Run the code and play its output into the terminal.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDevPlayground(tag = 'us-dev-playground') {
  if (!customElements.get(tag)) customElements.define(tag, DevPlaygroundElement)
}
