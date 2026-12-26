// Generated from registry/hero-app/hero-app.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for a phone app: store buttons beside a phone whose screens slide by on their own, pausing under the pointer, with dots to choose one.
// <us-hero-app>: set `heading`, `subheading`, `screens`, `rating`, `interval` as properties, listen for "store" (the event's detail).
import { createHeroApp, type PhoneScreen } from '@uispace/core/blocks/hero-app'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class HeroAppElement extends HTMLElement {

  #controller = createHeroApp({
    heading: undefined as unknown as string,
    subheading: undefined,
    screens: [] as PhoneScreen[],
    rating: undefined,
    interval: undefined,
    onStore: (detail) => this.dispatchEvent(new CustomEvent('store', { detail })),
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

  #screens: PhoneScreen[] = [] as PhoneScreen[]
  get screens(): PhoneScreen[] { return this.#screens }
  set screens(value: PhoneScreen[]) {
    this.#screens = value
    this.#controller.setScreens(value)
  }

  #rating?: string
  get rating(): string | undefined { return this.#rating }
  set rating(value: string | undefined) {
    this.#rating = value
    this.#controller.setRating(value)
  }

  #interval?: number
  get interval(): number | undefined { return this.#interval }
  set interval(value: number | undefined) {
    this.#interval = value
    this.#controller.setInterval(value)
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
    n0.setAttribute('data-slot', "hero-app")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "hero-app-copy")
    const n2 = document.createElement('h1')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('p')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "hero-app-stores")
    const n7 = document.createElement('button')
    n7.setAttribute('type', "button")
    n7.setAttribute('data-slot', "hero-app-store")
    n7.setAttribute('data-store', "apple")
    n7.addEventListener('click', () => controller.store('apple'))
    const n8 = document.createElement('small')
    const n9 = document.createTextNode("Download on the")
    n8.append(n9)
    n7.append(n8)
    const n10 = document.createElement('b')
    const n11 = document.createTextNode("App Store")
    n10.append(n11)
    n7.append(n10)
    n6.append(n7)
    const n12 = document.createElement('button')
    n12.setAttribute('type', "button")
    n12.setAttribute('data-slot', "hero-app-store")
    n12.setAttribute('data-store', "google")
    n12.addEventListener('click', () => controller.store('google'))
    const n13 = document.createElement('small')
    const n14 = document.createTextNode("Get it on")
    n13.append(n14)
    n12.append(n13)
    const n15 = document.createElement('b')
    const n16 = document.createTextNode("Google Play")
    n15.append(n16)
    n12.append(n15)
    n6.append(n12)
    n1.append(n6)
    const n17 = document.createComment('if')
    const n17show = toggle(n17, () => {
      const n18 = document.createElement('p')
      n18.setAttribute('data-slot', "hero-app-rating")
      const n19 = document.createElement('span')
      n19.setAttribute('aria-hidden', "true")
      const n20 = document.createTextNode("★★★★★")
      n19.append(n20)
      n18.append(n19)
      const n21 = document.createTextNode('')
      n18.append(n21)
      return { nodes: [n18], update: () => {
        n21.data = text(state.rating)
      } }
    }, undefined)
    n1.append(n17)
    n0.append(n1)
    const n22 = document.createElement('div')
    n22.setAttribute('data-slot', "hero-app-stage")
    const n23 = document.createElement('div')
    n23.setAttribute('data-slot', "hero-app-phone")
    n23.setAttribute('role', "group")
    n23.setAttribute('aria-roledescription', "carousel")
    n23.setAttribute('aria-label', "App screens")
    const n24 = document.createElement('div')
    n24.setAttribute('data-slot', "hero-app-strip")
    const n25 = document.createComment('each')
    const n25list = keyed(n25, (s: any) => s.id, (s: any) => {
      const n26 = document.createElement('div')
      n26.setAttribute('data-slot', "hero-app-screen")
      const n27 = document.createElement('small')
      const n28 = document.createTextNode('')
      n27.append(n28)
      n26.append(n27)
      const n29 = document.createElement('b')
      const n30 = document.createTextNode('')
      n29.append(n30)
      n26.append(n29)
      const n31 = document.createElement('span')
      const n32 = document.createTextNode('')
      n31.append(n32)
      n26.append(n31)
      const n33 = document.createElement('div')
      n33.setAttribute('data-slot', "hero-app-bars")
      n33.setAttribute('aria-hidden', "true")
      const n34 = document.createComment('each')
      const n34list = keyed(n34, (b: any) => b.id, (b: any) => {
        const n35 = document.createElement('i')
        const update = (next: any) => {
          b = next
          n35.style.setProperty('--h', text(b.h))
          n35.style.setProperty('--j', text(b.j))
        }
        update(b)
        return { node: n35, update }
      })
      n33.append(n34)
      n26.append(n33)
      const n36 = document.createElement('div')
      n36.setAttribute('data-slot', "hero-app-rows")
      n36.setAttribute('aria-hidden', "true")
      const n37 = document.createElement('i')
      n36.append(n37)
      const n38 = document.createElement('i')
      n36.append(n38)
      const n39 = document.createElement('i')
      n36.append(n39)
      n26.append(n36)
      const update = (next: any) => {
        s = next
        attr(n26, 'aria-hidden', s.on ? undefined : 'true')
        n26.style.setProperty('--hue', text(s.hue))
        n28.data = text(s.title)
        n30.data = text(s.stat)
        n32.data = text(s.label)
        n34list(s.bars)
      }
      update(s)
      return { node: n26, update }
    })
    n24.append(n25)
    n23.append(n24)
    n22.append(n23)
    const n40 = document.createElement('div')
    n40.setAttribute('data-slot', "hero-app-dots")
    const n41 = document.createComment('each')
    const n41list = keyed(n41, (d: any) => d.id, (d: any) => {
      const n42 = document.createElement('button')
      n42.setAttribute('type', "button")
      n42.addEventListener('click', () => controller.show(d.i))
      const update = (next: any) => {
        d = next
        attr(n42, 'aria-label', d.label)
        attr(n42, 'aria-current', d.on ? 'true' : undefined)
      }
      update(d)
      return { node: n42, update }
    })
    n40.append(n41)
    n22.append(n40)
    n0.append(n22)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.heading)
      n5.data = text(state.subheading)
      n17show(Boolean(state.rating))
      n24.style.setProperty('--shift', text(state.shift))
      n25list(state.screens)
      n41list(state.dots)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-app', controller: controller, agent: {'actions':{'show':'Show one phone screen by its index.','store':'Follow a store button: pass \'apple\' or \'google\'.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineHeroApp(tag = 'us-hero-app') {
  if (!customElements.get(tag)) customElements.define(tag, HeroAppElement)
}
