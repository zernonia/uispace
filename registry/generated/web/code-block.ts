// Generated from registry/code-block/code-block.spec.mjs: edit the spec, then run `pnpm generate`.
// Code with a file name, line numbers, highlighted lines and a copy button; long blocks fold with Show more.
// <us-code-block>: set `code`, `filename`, `highlight` as properties, listen for "copied" (the event's detail).
import { createCodeBlock } from '@uispace/core/code-block'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class CodeBlockElement extends HTMLElement {

  #controller = createCodeBlock({
    code: undefined as unknown as string,
    filename: undefined,
    highlight: undefined,
    onCopy: (detail) => this.dispatchEvent(new CustomEvent('copied', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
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

  #highlight?: string
  get highlight(): string | undefined { return this.#highlight }
  set highlight(value: string | undefined) {
    this.#highlight = value
    this.#controller.setHighlight(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('figure')
    n0.setAttribute('data-slot', "code-block")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('figcaption')
    n1.setAttribute('data-slot', "code-block-head")
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "code-block-name")
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('button')
    n4.setAttribute('type', "button")
    n4.setAttribute('data-slot', "code-block-copy")
    n4.addEventListener('click', () => controller.copy())
    const n5 = document.createElement('span')
    n5.setAttribute('data-slot', "clipboard-icon")
    n5.setAttribute('aria-hidden', "true")
    n4.append(n5)
    n1.append(n4)
    n0.append(n1)
    const n6 = document.createElement('pre')
    n6.setAttribute('data-slot', "code-block-pre")
    n6.setAttribute('tabindex', "0")
    const n7 = document.createElement('code')
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (line: any) => line.n, (line: any) => {
      const n9 = document.createElement('span')
      n9.setAttribute('data-slot', "code-block-line")
      const n10 = document.createElement('span')
      n10.setAttribute('data-slot', "code-block-number")
      n10.setAttribute('aria-hidden', "true")
      const n11 = document.createTextNode('')
      n10.append(n11)
      n9.append(n10)
      const n12 = document.createElement('span')
      n12.setAttribute('data-slot', "code-block-text")
      const n13 = document.createTextNode('')
      n12.append(n13)
      n9.append(n12)
      const update = (next: any) => {
        line = next
        attr(n9, 'data-marked', line.marked ? '' : undefined)
        n11.data = text(line.n)
        n13.data = text(line.text)
      }
      update(line)
      return { node: n9, update }
    })
    n7.append(n8)
    n6.append(n7)
    n0.append(n6)
    const n14 = document.createComment('if')
    const n14show = toggle(n14, () => {
      const n15 = document.createElement('button')
      n15.setAttribute('type', "button")
      n15.setAttribute('data-slot', "code-block-more")
      n15.addEventListener('click', () => controller.toggleExpand())
      const n16 = document.createTextNode('')
      n15.append(n16)
      return { nodes: [n15], update: () => {
        n16.data = text(state.expanded ? 'Show less' : 'Show more')
      } }
    }, undefined)
    n0.append(n14)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-clipped', state.clipped ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.filename)
      attr(n4, 'aria-label', state.copied ? 'Copied' : 'Copy code')
      attr(n4, 'data-copied', state.copied ? '' : undefined)
      n8list(state.lines)
      n14show(Boolean(state.long))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'code-block', controller: controller, agent: {'actions':{'toggleExpand':'Unfold a long block, or fold it again.','copy':'Copy the code to the clipboard.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineCodeBlock(tag = 'us-code-block') {
  if (!customElements.get(tag)) customElements.define(tag, CodeBlockElement)
}
