// Generated from registry/scroll-beam/scroll-beam.spec.mjs: edit the spec, then run `pnpm generate`.
// A line of light that draws itself down the page as you read, lighting each stop as it passes.
// <us-scroll-beam>: set `stops`, `at`, `label` as properties, listen for "reach" (the event's detail).
import { createScrollBeam, type BeamStop } from '@uispace/core/scroll-beam'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class ScrollBeamElement extends HTMLElement {

  #controller = createScrollBeam({
    stops: [] as BeamStop[],
    at: undefined,
    label: undefined,
    onReach: (detail) => this.dispatchEvent(new CustomEvent('reach', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #stops: BeamStop[] = [] as BeamStop[]
  get stops(): BeamStop[] { return this.#stops }
  set stops(value: BeamStop[]) {
    this.#stops = value
    this.#controller.setStops(value)
  }

  #at?: number
  get at(): number | undefined { return this.#at }
  set at(value: number | undefined) {
    this.#at = value
    this.#controller.setAt(value)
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
    n0.setAttribute('data-slot', "scroll-beam")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n1.setAttribute('data-slot', "scroll-beam-line")
    n1.setAttribute('aria-hidden', "true")
    n1.setAttribute('width', "40")
    const n2 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n2.setAttribute('data-slot', "scroll-beam-track")
    n1.append(n2)
    const n3 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n3.setAttribute('data-slot', "scroll-beam-light")
    n1.append(n3)
    const n4 = document.createElementNS('http://www.w3.org/2000/svg', 'g')
    n4.setAttribute('data-slot', "scroll-beam-head")
    const n5 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
    n5.setAttribute('r', "9")
    n4.append(n5)
    const n6 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
    n6.setAttribute('r', "4")
    n4.append(n6)
    n1.append(n4)
    n0.append(n1)
    const n7 = document.createElement('ol')
    n7.setAttribute('data-slot', "scroll-beam-stops")
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (x: any) => x.id, (x: any) => {
      const n9 = document.createElement('li')
      n9.setAttribute('data-slot', "scroll-beam-stop")
      const n10 = document.createElement('span')
      n10.setAttribute('data-slot', "scroll-beam-dot")
      n10.setAttribute('aria-hidden', "true")
      n9.append(n10)
      const n11 = document.createElement('div')
      const n12 = document.createComment('if')
      const n12show = toggle(n12, () => {
        const n13 = document.createElement('small')
        const n14 = document.createTextNode('')
        n13.append(n14)
        return { nodes: [n13], update: () => {
          n14.data = text(x.label)
        } }
      }, undefined)
      n11.append(n12)
      const n15 = document.createElement('h3')
      const n16 = document.createTextNode('')
      n15.append(n16)
      n11.append(n15)
      const n17 = document.createComment('if')
      const n17show = toggle(n17, () => {
        const n18 = document.createElement('p')
        const n19 = document.createTextNode('')
        n18.append(n19)
        return { nodes: [n18], update: () => {
          n19.data = text(x.text)
        } }
      }, undefined)
      n11.append(n17)
      const n20 = document.createComment('if')
      const n20show = toggle(n20, () => {
        const n21 = document.createElement('img')
        n21.setAttribute('alt', "")
        n21.setAttribute('decoding', "async")
        return { nodes: [n21], update: () => {
          attr(n21, 'src', x.image)
        } }
      }, undefined)
      n11.append(n20)
      n9.append(n11)
      const update = (next: any) => {
        x = next
        attr(n9, 'data-on', x.on ? '' : undefined)
        n12show(Boolean(x.label))
        n16.data = text(x.title)
        n17show(Boolean(x.text))
        n20show(Boolean(x.image))
      }
      update(x)
      return { node: n9, update }
    })
    n7.append(n8)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'height', state.height)
      attr(n2, 'd', state.d)
      attr(n3, 'd', state.d)
      attr(n7, 'aria-label', state.label)
      n8list(state.stops)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'scroll-beam', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineScrollBeam(tag = 'us-scroll-beam') {
  if (!customElements.get(tag)) customElements.define(tag, ScrollBeamElement)
}
