// Generated from registry/cta-countdown/cta-countdown.spec.mjs: edit the spec, then run `pnpm generate`.
// A launch countdown whose digits roll as they change, with a button; when the time comes it turns into a "we’re live" line.
// <us-cta-countdown>: set `title`, `subtitle`, `until`, `button`, `live` as properties, listen for "action" (the event's detail).
import { createCtaCountdown } from '@uispace/core/blocks/cta-countdown'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class CtaCountdownElement extends HTMLElement {

  #controller = createCtaCountdown({
    title: undefined as unknown as string,
    subtitle: undefined,
    until: undefined as unknown as number | string,
    button: undefined,
    live: undefined,
    onAction: (detail) => this.dispatchEvent(new CustomEvent('action', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #title: string = undefined as unknown as string
  get title(): string { return this.#title }
  set title(value: string) {
    this.#title = value
    this.#controller.setTitle(value)
  }

  #subtitle?: string
  get subtitle(): string | undefined { return this.#subtitle }
  set subtitle(value: string | undefined) {
    this.#subtitle = value
    this.#controller.setSubtitle(value)
  }

  #until: number | string = undefined as unknown as number | string
  get until(): number | string { return this.#until }
  set until(value: number | string) {
    this.#until = value
    this.#controller.setUntil(value)
  }

  #button?: string
  get button(): string | undefined { return this.#button }
  set button(value: string | undefined) {
    this.#button = value
    this.#controller.setButton(value)
  }

  #live?: string
  get live(): string | undefined { return this.#live }
  set live(value: string | undefined) {
    this.#live = value
    this.#controller.setLive(value)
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
    n0.setAttribute('data-slot', "cta-countdown")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "cta-countdown-panel")
    const n2 = document.createElement('h2')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('p')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    const n6 = document.createComment('if')
    const n6show = toggle(n6, () => {
      const n7 = document.createElement('div')
      n7.setAttribute('data-slot', "cta-countdown-clock")
      const n8 = document.createElement('p')
      n8.setAttribute('data-slot', "sr-only")
      const n9 = document.createTextNode('')
      n8.append(n9)
      n7.append(n8)
      const n10 = document.createComment('each')
      const n10list = keyed(n10, (u: any) => u.id, (u: any) => {
        const n11 = document.createElement('div')
        n11.setAttribute('data-slot', "cta-countdown-unit")
        n11.setAttribute('aria-hidden', "true")
        const n12 = document.createElement('span')
        n12.setAttribute('data-slot', "cta-countdown-digits")
        const n13 = document.createComment('each')
        const n13list = keyed(n13, (d: any) => d.id, (d: any) => {
          const n14 = document.createElement('span')
          n14.setAttribute('data-slot', "cta-countdown-digit")
          const n15 = document.createTextNode('')
          n14.append(n15)
          const update = (next: any) => {
            d = next
            n15.data = text(d.d)
          }
          update(d)
          return { node: n14, update }
        })
        n12.append(n13)
        n11.append(n12)
        const n16 = document.createElement('span')
        n16.setAttribute('data-slot', "cta-countdown-label")
        const n17 = document.createTextNode('')
        n16.append(n17)
        n11.append(n16)
        const update = (next: any) => {
          u = next
          n13list(u.digits)
          n17.data = text(u.label)
        }
        update(u)
        return { node: n11, update }
      })
      n7.append(n10)
      return { nodes: [n7], update: () => {
        n9.data = text('Starts in ' + state.spoken)
        n10list(state.units)
      } }
    }, () => {
      const n18 = document.createElement('p')
      n18.setAttribute('data-slot', "cta-countdown-live")
      n18.setAttribute('role', "status")
      const n19 = document.createTextNode('')
      n18.append(n19)
      return { nodes: [n18], update: () => {
        n19.data = text(state.live)
      } }
    })
    n1.append(n6)
    const n20 = document.createElement('button')
    n20.setAttribute('type', "button")
    n20.setAttribute('data-slot', "button")
    n20.setAttribute('data-variant', "solid")
    n20.addEventListener('click', () => controller.act())
    const n21 = document.createTextNode('')
    n20.append(n21)
    n1.append(n20)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-done', state.done ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.title)
      n5.data = text(state.subtitle)
      n6show(Boolean(!state.done))
      n21.data = text(state.button)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'cta-countdown', controller: controller, agent: {'actions':{'act':'Follow the button.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineCtaCountdown(tag = 'us-cta-countdown') {
  if (!customElements.get(tag)) customElements.define(tag, CtaCountdownElement)
}
