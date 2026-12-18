// Generated from registry/logos-cycle/logos-cycle.spec.mjs: edit the spec, then run `pnpm generate`.
// A wall of customer names where, every few seconds, one tile flips over to a name that wasn’t showing.
// <us-logos-cycle>: set `heading`, `logos`, `visible` as properties, listen for  (the event's detail).
import { createLogosCycle } from '@uispace/core/blocks/logos-cycle'
import { attr, keyed, text } from '@uispace/web/render'

export class LogosCycleElement extends HTMLElement {

  #controller = createLogosCycle({
    heading: undefined,
    logos: [] as string[],
    visible: undefined,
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

  #logos: string[] = [] as string[]
  get logos(): string[] { return this.#logos }
  set logos(value: string[]) {
    this.#logos = value
    this.#controller.setLogos(value)
  }

  #visible?: number
  get visible(): number | undefined { return this.#visible }
  set visible(value: number | undefined) {
    this.#visible = value
    this.#controller.setVisible(value)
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
    n0.setAttribute('data-slot', "logos-cycle")
    n0.setAttribute('data-block', "")
    root = n0
    const n1 = document.createElement('p')
    n1.setAttribute('data-slot', "logos-cycle-title")
    const n2 = document.createTextNode('')
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createElement('ul')
    n3.setAttribute('data-slot', "logos-cycle-grid")
    const n4 = document.createComment('each')
    const n4list = keyed(n4, (c: any) => c.key, (c: any) => {
      const n5 = document.createElement('li')
      n5.setAttribute('data-slot', "logos-cycle-cell")
      const n6 = document.createElement('span')
      const n7 = document.createTextNode('')
      n6.append(n7)
      n5.append(n6)
      const update = (next: any) => {
        c = next
        n7.data = text(c.name)
      }
      update(c)
      return { node: n5, update }
    })
    n3.append(n4)
    n0.append(n3)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n2.data = text(state.heading)
      n4list(state.cells)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'logos-cycle', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineLogosCycle(tag = 'us-logos-cycle') {
  if (!customElements.get(tag)) customElements.define(tag, LogosCycleElement)
}
