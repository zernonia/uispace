// Generated from registry/diff-viewer/diff-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// A code diff in one column or side by side: removed and added lines in red and green, long unchanged runs folded into a bar that opens in place.
// <us-diff-viewer>: set `original`, `changed`, `file`, `mode`, `context` as properties, listen for  (the event's detail).
import { createDiffViewer } from '@uispace/core/diff-viewer'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class DiffViewerElement extends HTMLElement {

  #controller = createDiffViewer({
    original: undefined as unknown as string,
    changed: undefined as unknown as string,
    file: undefined,
    mode: undefined,
    context: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #original: string = undefined as unknown as string
  get original(): string { return this.#original }
  set original(value: string) {
    this.#original = value
    this.#controller.setOriginal(value)
  }

  #changed: string = undefined as unknown as string
  get changed(): string { return this.#changed }
  set changed(value: string) {
    this.#changed = value
    this.#controller.setChanged(value)
  }

  #file?: string
  get file(): string | undefined { return this.#file }
  set file(value: string | undefined) {
    this.#file = value
    this.#controller.setFile(value)
  }

  #mode?: 'unified' | 'split'
  get mode(): 'unified' | 'split' | undefined { return this.#mode }
  set mode(value: 'unified' | 'split' | undefined) {
    this.#mode = value
    this.#controller.setMode(value)
  }

  #context?: number
  get context(): number | undefined { return this.#context }
  set context(value: number | undefined) {
    this.#context = value
    this.#controller.setContext(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "diff-viewer")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "diff-viewer-head")
    const n2 = document.createElement('b')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('span')
    n4.setAttribute('data-slot', "diff-viewer-stats")
    const n5 = document.createElement('ins')
    const n6 = document.createTextNode('')
    n5.append(n6)
    n4.append(n5)
    const n7 = document.createElement('del')
    const n8 = document.createTextNode('')
    n7.append(n8)
    n4.append(n7)
    n1.append(n4)
    const n9 = document.createElement('div')
    n9.setAttribute('data-slot', "diff-viewer-modes")
    n9.setAttribute('role', "group")
    n9.setAttribute('aria-label', "Layout")
    const n10 = document.createElement('button')
    n10.setAttribute('type', "button")
    n10.addEventListener('click', () => controller.setModeTo('unified'))
    const n11 = document.createTextNode("Unified")
    n10.append(n11)
    n9.append(n10)
    const n12 = document.createElement('button')
    n12.setAttribute('type', "button")
    n12.addEventListener('click', () => controller.setModeTo('split'))
    const n13 = document.createTextNode("Split")
    n12.append(n13)
    n9.append(n12)
    n1.append(n9)
    n0.append(n1)
    const n14 = document.createElement('div')
    n14.setAttribute('data-slot', "diff-viewer-body")
    n14.setAttribute('role', "region")
    n14.setAttribute('aria-label', "Changes")
    n14.setAttribute('tabindex', "0")
    const n15 = document.createComment('each')
    const n15list = keyed(n15, (r: any) => r.id, (r: any) => {
      const n16 = document.createElement('div')
      n16.setAttribute('data-slot', "diff-viewer-line")
      const n17 = document.createComment('if')
      const n17show = toggle(n17, () => {
        const n18 = document.createElement('button')
        n18.setAttribute('type', "button")
        n18.setAttribute('data-slot', "diff-viewer-fold")
        n18.addEventListener('click', () => controller.unfold(r.at))
        const n19 = document.createTextNode('')
        n18.append(n19)
        return { nodes: [n18], update: () => {
          n19.data = text(r.text)
        } }
      }, () => {
        const n20 = document.createComment('if')
        const n20show = toggle(n20, () => {
          const n21 = document.createElement('div')
          n21.setAttribute('data-slot', "diff-viewer-row")
          n21.setAttribute('data-split', "")
          const n22 = document.createElement('span')
          n22.setAttribute('data-slot', "diff-viewer-num")
          const n23 = document.createTextNode('')
          n22.append(n23)
          n21.append(n22)
          const n24 = document.createElement('code')
          const n25 = document.createTextNode('')
          n24.append(n25)
          n21.append(n24)
          const n26 = document.createElement('span')
          n26.setAttribute('data-slot', "diff-viewer-num")
          const n27 = document.createTextNode('')
          n26.append(n27)
          n21.append(n26)
          const n28 = document.createElement('code')
          const n29 = document.createTextNode('')
          n28.append(n29)
          n21.append(n28)
          return { nodes: [n21], update: () => {
            n23.data = text(r.a)
            attr(n24, 'data-kind', r.leftKind)
            n25.data = text(r.left)
            n27.data = text(r.b)
            attr(n28, 'data-kind', r.rightKind)
            n29.data = text(r.right)
          } }
        }, () => {
          const n30 = document.createElement('div')
          n30.setAttribute('data-slot', "diff-viewer-row")
          const n31 = document.createElement('span')
          n31.setAttribute('data-slot', "diff-viewer-num")
          const n32 = document.createTextNode('')
          n31.append(n32)
          n30.append(n31)
          const n33 = document.createElement('span')
          n33.setAttribute('data-slot', "diff-viewer-num")
          const n34 = document.createTextNode('')
          n33.append(n34)
          n30.append(n33)
          const n35 = document.createElement('span')
          n35.setAttribute('data-slot', "diff-viewer-sign")
          n35.setAttribute('aria-hidden', "true")
          const n36 = document.createTextNode('')
          n35.append(n36)
          n30.append(n35)
          const n37 = document.createElement('code')
          const n38 = document.createTextNode('')
          n37.append(n38)
          n30.append(n37)
          return { nodes: [n30], update: () => {
            attr(n30, 'data-kind', r.kind)
            n32.data = text(r.a)
            n34.data = text(r.b)
            n36.data = text(r.sign)
            n38.data = text(r.text)
          } }
        })
        return { nodes: [n20], update: () => {
          n20show(Boolean(state.split))
        } }
      })
      n16.append(n17)
      const update = (next: any) => {
        r = next
        n17show(Boolean(r.fold))
      }
      update(r)
      return { node: n16, update }
    })
    n14.append(n15)
    n0.append(n14)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-mode', state.split ? 'split' : 'unified')
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.file)
      n6.data = text(state.added)
      n8.data = text(state.removed)
      attr(n10, 'aria-pressed', state.unified ? 'true' : 'false')
      attr(n12, 'aria-pressed', state.split ? 'true' : 'false')
      n15list(state.rows)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'diff-viewer', controller: controller, agent: {'actions':{'unfold':'Open a folded run of unchanged lines: pass its index.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDiffViewer(tag = 'us-diff-viewer') {
  if (!customElements.get(tag)) customElements.define(tag, DiffViewerElement)
}
