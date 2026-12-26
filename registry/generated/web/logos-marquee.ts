// Generated from registry/logos-marquee/logos-marquee.spec.mjs: edit the spec, then run `pnpm generate`.
// Customer names in a strip that scrolls on its own, fading at both edges and pausing under the pointer.
// <us-logos-marquee>: set `heading`, `logos`, `duration` as properties, listen for  (the event's detail).
import { createLogosMarquee, type Logo } from '@uispace/core/blocks/logos-marquee'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class LogosMarqueeElement extends HTMLElement {

  #controller = createLogosMarquee({
    heading: undefined,
    logos: [] as Logo[],
    duration: undefined,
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

  #logos: Logo[] = [] as Logo[]
  get logos(): Logo[] { return this.#logos }
  set logos(value: Logo[]) {
    this.#logos = value
    this.#controller.setLogos(value)
  }

  #duration?: number
  get duration(): number | undefined { return this.#duration }
  set duration(value: number | undefined) {
    this.#duration = value
    this.#controller.setDuration(value)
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
    n0.setAttribute('data-slot', "logos-marquee")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('p')
      n2.setAttribute('data-slot', "logos-marquee-heading")
      const n3 = document.createTextNode('')
      n2.append(n3)
      return { nodes: [n2], update: () => {
        n3.data = text(state.heading)
      } }
    }, undefined)
    n0.append(n1)
    const n4 = document.createElement('div')
    n4.setAttribute('data-slot', "logos-marquee-viewport")
    const n5 = document.createElement('ul')
    n5.setAttribute('data-slot', "logos-marquee-track")
    const n6 = document.createComment('each')
    const n6list = keyed(n6, (c: any) => c.id, (c: any) => {
      const n7 = document.createElement('li')
      n7.setAttribute('data-slot', "logos-marquee-logo")
      const n8 = document.createComment('if')
      const n8show = toggle(n8, () => {
        const n9 = document.createElement('img')
        n9.setAttribute('data-slot', "logo-image")
        n9.setAttribute('draggable', "false")
        n9.setAttribute('decoding', "async")
        return { nodes: [n9], update: () => {
          attr(n9, 'src', c.src)
          attr(n9, 'alt', c.name)
        } }
      }, () => {
        const n10 = document.createElement('span')
        n10.setAttribute('data-slot', "logo-mark")
        const n11 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        n11.setAttribute('viewBox', "0 0 24 24")
        n11.setAttribute('aria-hidden', "true")
        const n12 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n12.setAttribute('fill-rule', "evenodd")
        n11.append(n12)
        n10.append(n11)
        const n13 = document.createTextNode('')
        n10.append(n13)
        return { nodes: [n10], update: () => {
          attr(n12, 'd', c.mark)
          n13.data = text(c.name)
        } }
      })
      n7.append(n8)
      const update = (next: any) => {
        c = next
        attr(n7, 'aria-hidden', c.copy ? 'true' : undefined)
        n8show(Boolean(c.src))
      }
      update(c)
      return { node: n7, update }
    })
    n5.append(n6)
    n4.append(n5)
    n0.append(n4)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--duration', text(state.duration))
      n1show(Boolean(state.heading))
      n6list(state.cells)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'logos-marquee', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineLogosMarquee(tag = 'us-logos-marquee') {
  if (!customElements.get(tag)) customElements.define(tag, LogosMarqueeElement)
}
