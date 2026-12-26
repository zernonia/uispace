// Generated from registry/marquee/marquee.spec.mjs: edit the spec, then run `pnpm generate`.
// An endless row that drifts sideways and eases to a crawl while hovered.
// <us-marquee>: set `items`, `speed` as properties, listen for  (the event's detail).
import { createMarquee } from '@uispace/core/marquee'
import { attr, keyed, text } from '@uispace/web/render'

export class MarqueeElement extends HTMLElement {

  #controller = createMarquee({
    items: [] as string[],
    speed: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: string[] = [] as string[]
  get items(): string[] { return this.#items }
  set items(value: string[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #speed?: number
  get speed(): number | undefined { return this.#speed }
  set speed(value: number | undefined) {
    this.#speed = value
    this.#controller.setSpeed(value)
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
    n0.setAttribute('data-slot', "marquee")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "marquee-track")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (entry: any) => entry.key, (entry: any) => {
      const n3 = document.createElement('span')
      n3.setAttribute('data-slot', "marquee-item")
      const n4 = document.createTextNode('')
      n3.append(n4)
      const update = (next: any) => {
        entry = next
        attr(n3, 'aria-hidden', entry.copy ? 'true' : undefined)
        n4.data = text(entry.item)
      }
      update(entry)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n2list(state.loop)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'marquee', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineMarquee(tag = 'us-marquee') {
  if (!customElements.get(tag)) customElements.define(tag, MarqueeElement)
}
