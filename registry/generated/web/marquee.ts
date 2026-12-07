// Generated from registry/marquee/marquee.spec.mjs: edit the spec, then run `pnpm generate`.
// An endless row that drifts sideways and eases to a crawl while hovered.
// <uv-marquee>: set `items`, `speed` as properties, listen for  (the event's detail).
import { createMarquee } from '@uiverse/core/marquee'
import { attr, keyed, slotted, toggle } from '@uiverse/web/render'

export class MarqueeElement extends HTMLElement {

  #given?: Node[]
  #controller = createMarquee({
    items: [] as string[],
    speed: undefined,
  })
  #unsubscribe?: () => void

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
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "marquee")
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
        n4.data = String((entry.item) ?? '')
      }
      update(entry)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      n2list(state.loop)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineMarquee(tag = 'uv-marquee') {
  if (!customElements.get(tag)) customElements.define(tag, MarqueeElement)
}
