// Generated from registry/navbar/navbar.spec.mjs: edit the spec, then run `pnpm generate`.
// Brand, links and a call to action; a soft pill follows the pointer across the links, and on narrow screens a menu button opens them.
// <us-navbar>: set `brand`, `links`, `cta`, `value` as properties, listen for "navigate" (the event's detail).
import { createNavbar, type NavLink } from '@uispace/core/blocks/navbar'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class NavbarElement extends HTMLElement {

  #given?: Node[]
  #controller = createNavbar({
    brand: undefined as unknown as string,
    links: [] as NavLink[],
    cta: undefined,
    value: undefined,
    onNavigate: (detail) => this.dispatchEvent(new CustomEvent('navigate', { detail })),
  })
  #unsubscribe?: () => void

  #brand: string = undefined as unknown as string
  get brand(): string { return this.#brand }
  set brand(value: string) {
    this.#brand = value
    this.#controller.setBrand(value)
  }

  #links: NavLink[] = [] as NavLink[]
  get links(): NavLink[] { return this.#links }
  set links(value: NavLink[]) {
    this.#links = value
    this.#controller.setLinks(value)
  }

  #cta?: string
  get cta(): string | undefined { return this.#cta }
  set cta(value: string | undefined) {
    this.#cta = value
    this.#controller.setCta(value)
  }

  #value?: string
  get value(): string | undefined { return this.#value }
  set value(value: string | undefined) {
    this.#value = value
    this.#controller.setValue(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('header')
    n0.setAttribute('data-slot', "navbar")
    n0.setAttribute('data-block', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "navbar-bar")
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "navbar-brand")
    const n3 = document.createElement('i')
    n3.setAttribute('aria-hidden', "true")
    n2.append(n3)
    const n4 = document.createTextNode('')
    n2.append(n4)
    n1.append(n2)
    const n5 = document.createElement('nav')
    n5.setAttribute('data-slot', "navbar-nav")
    n5.setAttribute('aria-label', "Main")
    const n6 = document.createElement('ul')
    n6.setAttribute('data-slot', "navbar-links")
    const n7 = document.createElement('li')
    n7.setAttribute('data-slot', "navbar-hover")
    n7.setAttribute('aria-hidden', "true")
    n6.append(n7)
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (l: any) => l.id, (l: any) => {
      const n9 = document.createElement('li')
      const n10 = document.createElement('button')
      n10.setAttribute('type', "button")
      n10.setAttribute('data-slot', "navbar-link")
      n10.addEventListener('click', () => controller.go(l.id))
      const n11 = document.createTextNode('')
      n10.append(n11)
      n9.append(n10)
      const update = (next: any) => {
        l = next
        attr(n10, 'aria-current', l.active ? 'page' : undefined)
        n11.data = text(l.label)
      }
      update(l)
      return { node: n9, update }
    })
    n6.append(n8)
    n5.append(n6)
    n1.append(n5)
    const n12 = document.createElement('div')
    n12.setAttribute('data-slot', "navbar-end")
    const n13 = document.createElement('button')
    n13.setAttribute('type', "button")
    n13.setAttribute('data-slot', "button")
    n13.setAttribute('data-variant', "solid")
    n13.setAttribute('data-size', "sm")
    const n14 = document.createTextNode('')
    n13.append(n14)
    n12.append(n13)
    const n15 = document.createElement('button')
    n15.setAttribute('type', "button")
    n15.setAttribute('data-slot', "navbar-burger")
    n15.setAttribute('aria-label', "Menu")
    n15.addEventListener('click', () => controller.toggleMenu())
    const n16 = document.createElement('i')
    n15.append(n16)
    const n17 = document.createElement('i')
    n15.append(n17)
    n12.append(n15)
    n1.append(n12)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-open', state.open ? '' : undefined)
      n4.data = text(state.brand)
      n8list(state.links)
      n14.data = text(state.cta)
      attr(n15, 'aria-expanded', state.open ? 'true' : 'false')
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'navbar', controller: controller, agent: {'actions':{'go':'Follow a link: pass its id.','toggleMenu':'Open or close the menu (narrow screens).'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineNavbar(tag = 'us-navbar') {
  if (!customElements.get(tag)) customElements.define(tag, NavbarElement)
}
