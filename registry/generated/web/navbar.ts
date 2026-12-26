// Generated from registry/navbar/navbar.spec.mjs: edit the spec, then run `pnpm generate`.
// Brand, links and a call to action; a soft pill follows the pointer across the links, and on narrow screens a menu button opens them.
// <us-navbar>: set `brand`, `links`, `cta`, `value` as properties, listen for "navigate" (the event's detail).
import { createNavbar, type NavLink } from '@uispace/core/blocks/navbar'
import { attr, keyed, text } from '@uispace/web/render'
import '@ui-sdk/web/navigation-menu'

export class NavbarElement extends HTMLElement {

  #controller = createNavbar({
    brand: undefined as unknown as string,
    links: [] as NavLink[],
    cta: undefined,
    value: undefined,
    onNavigate: (detail) => this.dispatchEvent(new CustomEvent('navigate', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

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
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('header')
    n0.setAttribute('data-slot', "navbar")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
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
    const n5 = document.createElement('ui-navigation-menu')
    n5.setAttribute('data-part', "navbar-nav")
    n5.setAttribute('aria-label', "Main")
    const n6 = document.createElement('ui-navigation-menu-list')
    n6.setAttribute('data-part', "navbar-links")
    const n7 = document.createElement('li')
    n7.setAttribute('data-slot', "navbar-hover")
    n7.setAttribute('aria-hidden', "true")
    n6.append(n7)
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (l: any) => l.id, (l: any) => {
      const n9 = document.createElement('ui-navigation-menu-item')
      const n10 = document.createElement('ui-navigation-menu-link')
      const n10w = document.createElement('a')
      n10.append(n10w)
      n10w.setAttribute('data-part', "navbar-link")
      const n11 = document.createTextNode('')
      n10w.append(n11)
      n9.append(n10)
      const update = (next: any) => {
        l = next
        attr(n10w, 'href', '#' + l.id)
        attr(n10w, 'data-id', l.id)
        n11.data = text(l.label)
        if ('current' in n10) { const n10$current = l.active; queueMicrotask(() => { if ((n10 as any).current !== n10$current) (n10 as any).current = n10$current }) } else attr(n10, 'current', l.active)
        if ('value' in n9) { const n9$value = l.id; queueMicrotask(() => { if ((n9 as any).value !== n9$value) (n9 as any).value = n9$value }) } else attr(n9, 'value', l.id)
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
      attr(n0, 'class', (this.className || undefined))
      n4.data = text(state.brand)
      n8list(state.links)
      n14.data = text(state.cta)
      attr(n15, 'aria-expanded', state.open ? 'true' : 'false')
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'navbar', controller: controller, agent: {'actions':{'go':'Follow a link: pass its id.','toggleMenu':'Open or close the menu (narrow screens).'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineNavbar(tag = 'us-navbar') {
  if (!customElements.get(tag)) customElements.define(tag, NavbarElement)
}
