// Generated from registry/animated-beam/animated-beam.spec.mjs: edit the spec, then run `pnpm generate`.
// Sources, a hub and targets joined by curved paths that pulses of light run along, for “how it connects” diagrams.
// <us-animated-beam>: set `from`, `to`, `hub` as properties, listen for  (the event's detail).
import { createAnimatedBeam, type BeamNode } from '@uispace/core/animated-beam'
import { attr, keyed, text } from '@uispace/web/render'

export class AnimatedBeamElement extends HTMLElement {

  #controller = createAnimatedBeam({
    from: [] as BeamNode[],
    to: [] as BeamNode[],
    hub: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #from: BeamNode[] = [] as BeamNode[]
  get from(): BeamNode[] { return this.#from }
  set from(value: BeamNode[]) {
    this.#from = value
    this.#controller.setFrom(value)
  }

  #to: BeamNode[] = [] as BeamNode[]
  get to(): BeamNode[] { return this.#to }
  set to(value: BeamNode[]) {
    this.#to = value
    this.#controller.setTo(value)
  }

  #hub?: string
  get hub(): string | undefined { return this.#hub }
  set hub(value: string | undefined) {
    this.#hub = value
    this.#controller.setHub(value)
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
    n0.setAttribute('data-slot', "animated-beam")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n1.setAttribute('data-slot', "animated-beam-paths")
    n1.setAttribute('aria-hidden', "true")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (p: any) => p.id, (p: any) => {
      const n3 = document.createElementNS('http://www.w3.org/2000/svg', 'g')
      const n4 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n4.setAttribute('data-slot', "animated-beam-path")
      n3.append(n4)
      const n5 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n5.setAttribute('data-slot', "animated-beam-pulse")
      n5.setAttribute('pathLength', "100")
      n3.append(n5)
      const update = (next: any) => {
        p = next
        attr(n4, 'd', p.d)
        attr(n5, 'd', p.d)
        n5.style.setProperty('--delay', text(p.delay))
      }
      update(p)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const n6 = document.createElement('ul')
    n6.setAttribute('data-slot', "animated-beam-column")
    n6.setAttribute('data-side', "from")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (n: any) => n.id, (n: any) => {
      const n8 = document.createElement('li')
      n8.setAttribute('data-slot', "animated-beam-node")
      n8.setAttribute('data-side', "from")
      const n9 = document.createElement('span')
      n9.setAttribute('data-slot', "animated-beam-icon")
      n9.setAttribute('aria-hidden', "true")
      const n10 = document.createTextNode('')
      n9.append(n10)
      n8.append(n9)
      const n11 = document.createElement('span')
      const n12 = document.createTextNode('')
      n11.append(n12)
      n8.append(n11)
      const update = (next: any) => {
        n = next
        attr(n8, 'data-id', n.id)
        n10.data = text(n.icon ?? n.label[0])
        n12.data = text(n.label)
      }
      update(n)
      return { node: n8, update }
    })
    n6.append(n7)
    n0.append(n6)
    const n13 = document.createElement('div')
    n13.setAttribute('data-slot', "animated-beam-hub")
    const n14 = document.createTextNode('')
    n13.append(n14)
    n0.append(n13)
    const n15 = document.createElement('ul')
    n15.setAttribute('data-slot', "animated-beam-column")
    n15.setAttribute('data-side', "to")
    const n16 = document.createComment('each')
    const n16list = keyed(n16, (n: any) => n.id, (n: any) => {
      const n17 = document.createElement('li')
      n17.setAttribute('data-slot', "animated-beam-node")
      n17.setAttribute('data-side', "to")
      const n18 = document.createElement('span')
      n18.setAttribute('data-slot', "animated-beam-icon")
      n18.setAttribute('aria-hidden', "true")
      const n19 = document.createTextNode('')
      n18.append(n19)
      n17.append(n18)
      const n20 = document.createElement('span')
      const n21 = document.createTextNode('')
      n20.append(n21)
      n17.append(n20)
      const update = (next: any) => {
        n = next
        attr(n17, 'data-id', n.id)
        n19.data = text(n.icon ?? n.label[0])
        n21.data = text(n.label)
      }
      update(n)
      return { node: n17, update }
    })
    n15.append(n16)
    n0.append(n15)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'viewBox', '0 0 ' + state.width + ' ' + state.height)
      n2list(state.paths)
      n7list(state.from)
      n14.data = text(state.hub)
      n16list(state.to)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'animated-beam', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineAnimatedBeam(tag = 'us-animated-beam') {
  if (!customElements.get(tag)) customElements.define(tag, AnimatedBeamElement)
}
