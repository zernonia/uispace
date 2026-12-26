// Generated from registry/hero-waitlist/hero-waitlist.spec.mjs: edit the spec, then run `pnpm generate`.
// A waitlist hero: the email field shakes on a bad address and turns into your place in the queue, counted up, beside the people who joined before you.
// <us-hero-waitlist>: set `heading`, `subheading`, `badge`, `count`, `avatars`, `button` as properties, listen for "join" (the event's detail).
import { createHeroWaitlist } from '@uispace/core/blocks/hero-waitlist'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class HeroWaitlistElement extends HTMLElement {

  #controller = createHeroWaitlist({
    heading: undefined as unknown as string,
    subheading: undefined,
    badge: undefined,
    count: undefined,
    avatars: undefined,
    button: undefined,
    onJoin: (detail) => this.dispatchEvent(new CustomEvent('join', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading: string = undefined as unknown as string
  get heading(): string { return this.#heading }
  set heading(value: string) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #badge?: string
  get badge(): string | undefined { return this.#badge }
  set badge(value: string | undefined) {
    this.#badge = value
    this.#controller.setBadge(value)
  }

  #count?: number
  get count(): number | undefined { return this.#count }
  set count(value: number | undefined) {
    this.#count = value
    this.#controller.setCount(value)
  }

  #avatars?: string[]
  get avatars(): string[] | undefined { return this.#avatars }
  set avatars(value: string[] | undefined) {
    this.#avatars = value
    this.#controller.setAvatars(value)
  }

  #button?: string
  get button(): string | undefined { return this.#button }
  set button(value: string | undefined) {
    this.#button = value
    this.#controller.setButton(value)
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
    n0.setAttribute('data-slot', "hero-waitlist")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "hero-waitlist-inner")
    const n2 = document.createComment('if')
    const n2show = toggle(n2, () => {
      const n3 = document.createElement('p')
      n3.setAttribute('data-slot', "hero-waitlist-badge")
      const n4 = document.createElement('i')
      n4.setAttribute('aria-hidden', "true")
      n3.append(n4)
      const n5 = document.createTextNode('')
      n3.append(n5)
      return { nodes: [n3], update: () => {
        n5.data = text(state.badge)
      } }
    }, undefined)
    n1.append(n2)
    const n6 = document.createElement('h1')
    const n7 = document.createTextNode('')
    n6.append(n7)
    n1.append(n6)
    const n8 = document.createElement('p')
    n8.setAttribute('data-slot', "hero-waitlist-sub")
    const n9 = document.createTextNode('')
    n8.append(n9)
    n1.append(n8)
    const n10 = document.createComment('if')
    const n10show = toggle(n10, () => {
      const n11 = document.createElement('form')
      n11.setAttribute('data-slot', "hero-waitlist-form")
      n11.setAttribute('novalidate', "")
      const n12 = document.createElement('input')
      n12.setAttribute('type', "email")
      n12.setAttribute('name', "email")
      n12.setAttribute('autocomplete', "email")
      n12.setAttribute('placeholder', "you@company.com")
      n12.setAttribute('aria-label', "Email address")
      n11.append(n12)
      const n13 = document.createElement('button')
      n13.setAttribute('type', "submit")
      n13.setAttribute('data-slot', "button")
      n13.setAttribute('data-variant', "solid")
      const n14 = document.createTextNode('')
      n13.append(n14)
      n11.append(n13)
      return { nodes: [n11], update: () => {
        attr(n12, 'aria-invalid', state.error ? 'true' : undefined)
        n14.data = text(state.button)
      } }
    }, () => {
      const n15 = document.createElement('div')
      n15.setAttribute('data-slot', "hero-waitlist-place")
      n15.setAttribute('role', "status")
      const n16 = document.createElement('span')
      const n17 = document.createTextNode("You’re in. Your place in line")
      n16.append(n17)
      n15.append(n16)
      const n18 = document.createElement('b')
      const n19 = document.createTextNode('')
      n18.append(n19)
      n15.append(n18)
      const n20 = document.createElement('small')
      const n21 = document.createTextNode("We’ll write to ")
      n20.append(n21)
      const n22 = document.createTextNode('')
      n20.append(n22)
      const n23 = document.createTextNode(" when it’s your turn.")
      n20.append(n23)
      n15.append(n20)
      const n24 = document.createElement('button')
      n24.setAttribute('type', "button")
      n24.setAttribute('data-slot', "hero-waitlist-undo")
      n24.addEventListener('click', () => controller.reset())
      const n25 = document.createTextNode("Use another email")
      n24.append(n25)
      n15.append(n24)
      return { nodes: [n15], update: () => {
        n19.data = text(state.position)
        n22.data = text(state.email)
      } }
    })
    n1.append(n10)
    const n26 = document.createElement('p')
    n26.setAttribute('data-slot', "hero-waitlist-error")
    n26.setAttribute('aria-live', "polite")
    const n27 = document.createTextNode('')
    n26.append(n27)
    n1.append(n26)
    const n28 = document.createElement('div')
    n28.setAttribute('data-slot', "hero-waitlist-people")
    const n29 = document.createElement('span')
    n29.setAttribute('data-slot', "hero-waitlist-avatars")
    n29.setAttribute('aria-hidden', "true")
    const n30 = document.createComment('each')
    const n30list = keyed(n30, (a: any) => a.id, (a: any) => {
      const n31 = document.createElement('i')
      const n32 = document.createComment('if')
      const n32show = toggle(n32, () => {
        const n33 = document.createElement('img')
        n33.setAttribute('data-slot', "hero-waitlist-image")
        n33.setAttribute('alt', "")
        n33.setAttribute('draggable', "false")
        n33.setAttribute('decoding', "async")
        return { nodes: [n33], update: () => {
          attr(n33, 'src', a.img)
        } }
      }, undefined)
      n31.append(n32)
      const n34 = document.createTextNode('')
      n31.append(n34)
      const update = (next: any) => {
        a = next
        n31.style.setProperty('--i', text(a.i))
        n31.style.setProperty('--hue', text(a.hue))
        n32show(Boolean(a.img))
        n34.data = text(a.text)
      }
      update(a)
      return { node: n31, update }
    })
    n29.append(n30)
    n28.append(n29)
    const n35 = document.createElement('small')
    const n36 = document.createTextNode('')
    n35.append(n36)
    n28.append(n35)
    n1.append(n28)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'data-joined', state.joined ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n2show(Boolean(state.badge))
      n7.data = text(state.heading)
      n9.data = text(state.subheading)
      n10show(Boolean(!state.joined))
      n27.data = text(state.error)
      n30list(state.avatars)
      n36.data = text(state.people)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-waitlist', controller: controller, agent: {'actions':{'reset':'Clear the form to enter another address.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineHeroWaitlist(tag = 'us-hero-waitlist') {
  if (!customElements.get(tag)) customElements.define(tag, HeroWaitlistElement)
}
