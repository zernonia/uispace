// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// A guided walk through an interface: a spotlight glides from target to target with a card explaining each.
// <us-tour>: set `steps` as properties, listen for "finish" (the event's detail); children fill the content.
import { createTour, type TourStep } from '@uispace/core/tour'
import { attr, slotted, text, toggle } from '@uispace/web/render'

export class TourElement extends HTMLElement {

  #given?: Node[]
  #controller = createTour({
    steps: [] as TourStep[],
    onFinish: (detail) => this.dispatchEvent(new CustomEvent('finish', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #steps: TourStep[] = [] as TourStep[]
  get steps(): TourStep[] { return this.#steps }
  set steps(value: TourStep[]) {
    this.#steps = value
    this.#controller.setSteps(value)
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
    n0.setAttribute('data-slot', "tour")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "tour-stage")
    const n2 = document.createElement('span')
    n2.style.display = 'contents'
    const n2given = slotted(given, 'default')
    const n2render = n2given.length ? () => n2given : undefined
    if (!n2render) (() => {

      n2.append()
      return () => {
      }
    })()
    if (n2render) n2.append(...[n2render()].flat())
    n1.append(n2)
    const n3 = document.createComment('if')
    const n3show = toggle(n3, () => {
      const n4 = document.createElement('div')
      n4.setAttribute('data-slot', "tour-layer")
      const n5 = document.createElement('div')
      n5.setAttribute('data-slot', "tour-spotlight")
      n5.setAttribute('aria-hidden', "true")
      n4.append(n5)
      const n6 = document.createElement('div')
      n6.setAttribute('role', "dialog")
      n6.setAttribute('aria-modal', "false")
      n6.setAttribute('tabindex', "-1")
      n6.setAttribute('data-slot', "tour-card")
      const n7 = document.createElement('div')
      n7.setAttribute('data-slot', "tour-count")
      const n8 = document.createTextNode('')
      n7.append(n8)
      const n9 = document.createTextNode(" of ")
      n7.append(n9)
      const n10 = document.createTextNode('')
      n7.append(n10)
      n6.append(n7)
      const n11 = document.createElement('div')
      n11.setAttribute('data-slot', "tour-title")
      const n12 = document.createTextNode('')
      n11.append(n12)
      n6.append(n11)
      const n13 = document.createElement('p')
      n13.setAttribute('data-slot', "tour-body")
      const n14 = document.createTextNode('')
      n13.append(n14)
      n6.append(n13)
      const n15 = document.createElement('div')
      n15.setAttribute('data-slot', "tour-actions")
      const n16 = document.createElement('button')
      n16.setAttribute('type', "button")
      n16.setAttribute('data-slot', "tour-skip")
      n16.addEventListener('click', () => controller.close())
      const n17 = document.createTextNode("Skip")
      n16.append(n17)
      n15.append(n16)
      const n18 = document.createComment('if')
      const n18show = toggle(n18, () => {
        const n19 = document.createElement('button')
        n19.setAttribute('type', "button")
        n19.setAttribute('data-slot', "tour-back")
        n19.addEventListener('click', () => controller.back())
        const n20 = document.createTextNode("Back")
        n19.append(n20)
        return { nodes: [n19], update: () => {
        } }
      }, undefined)
      n15.append(n18)
      const n21 = document.createElement('button')
      n21.setAttribute('type', "button")
      n21.setAttribute('data-slot', "tour-next")
      n21.addEventListener('click', () => controller.next())
      const n22 = document.createTextNode('')
      n21.append(n22)
      n15.append(n21)
      n6.append(n15)
      n4.append(n6)
      return { nodes: [n4], update: () => {
        attr(n6, 'aria-label', state.step?.title ?? 'Tour')
        n8.data = text(state.number)
        n10.data = text(state.count)
        n12.data = text(state.step?.title ?? '')
        n14.data = text(state.step?.body ?? '')
        n18show(Boolean(!state.first))
        n22.data = text(state.last ? 'Done' : 'Next')
      } }
    }, () => {
      const n23 = document.createElement('button')
      n23.setAttribute('type', "button")
      n23.setAttribute('data-slot', "tour-start")
      n23.addEventListener('click', () => controller.start())
      const n24 = document.createTextNode("Take the tour")
      n23.append(n24)
      return { nodes: [n23], update: () => {
      } }
    })
    n1.append(n3)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-open', state.open ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3show(Boolean(state.open))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'tour', controller: controller, agent: {'actions':{'start':'Start the tour.','next':'Go to the next stop.','back':'Go back a stop.','finish':'Finish the tour.','close':'Close the tour where it is.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineTour(tag = 'us-tour') {
  if (!customElements.get(tag)) customElements.define(tag, TourElement)
}
