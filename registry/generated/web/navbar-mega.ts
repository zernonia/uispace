// Generated from registry/navbar-mega/navbar-mega.spec.mjs: edit the spec, then run `pnpm generate`.
// A navigation bar whose menus share one panel: moving between them slides the content and resizes the panel; on narrow screens it folds into a menu button.
// <us-navbar-mega>: set `brand`, `menus`, `links`, `cta` as properties, listen for "navigate" (the event's detail).
import { createNavbarMega, type MegaMenu } from '@uispace/core/blocks/navbar-mega'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/navigation-menu'

export class NavbarMegaElement extends HTMLElement {

  #controller = createNavbarMega({
    brand: undefined as unknown as string,
    menus: [] as MegaMenu[],
    links: undefined,
    cta: undefined,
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

  #menus: MegaMenu[] = [] as MegaMenu[]
  get menus(): MegaMenu[] { return this.#menus }
  set menus(value: MegaMenu[]) {
    this.#menus = value
    this.#controller.setMenus(value)
  }

  #links?: string[]
  get links(): string[] | undefined { return this.#links }
  set links(value: string[] | undefined) {
    this.#links = value
    this.#controller.setLinks(value)
  }

  #cta?: string
  get cta(): string | undefined { return this.#cta }
  set cta(value: string | undefined) {
    this.#cta = value
    this.#controller.setCta(value)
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
    n0.setAttribute('data-slot', "navbar-mega")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('ui-navigation-menu')
    n1.setAttribute('data-part', "navbar-mega-bar")
    n1.setAttribute('aria-label', "Main")
    n1.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.setOpen($value) })
    const n2 = document.createElement('button')
    n2.setAttribute('type', "button")
    n2.setAttribute('data-slot', "navbar-mega-brand")
    n2.addEventListener('click', () => controller.navigate('home'))
    const n3 = document.createElement('i')
    n3.setAttribute('aria-hidden', "true")
    const n4 = document.createTextNode('')
    n3.append(n4)
    n2.append(n3)
    const n5 = document.createTextNode('')
    n2.append(n5)
    n1.append(n2)
    const n6 = document.createElement('ui-navigation-menu-list')
    n6.setAttribute('data-part', "navbar-mega-menus")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (m: any) => m.id, (m: any) => {
      const n8 = document.createElement('ui-navigation-menu-item')
      const n9 = document.createElement('ui-navigation-menu-trigger')
      const n9w = document.createElement('button')
      n9.append(n9w)
      n9w.setAttribute('data-part', "navbar-mega-trigger")
      const n10 = document.createTextNode('')
      n9w.append(n10)
      n8.append(n9)
      const n11 = document.createElement('ui-navigation-menu-content')
      n11.setAttribute('data-part', "navbar-mega-content")
      const n12 = document.createComment('each')
      const n12list = keyed(n12, (x: any) => x.id, (x: any) => {
        const n13 = document.createElement('ui-navigation-menu-link')
        const n13w = document.createElement('a')
        n13.append(n13w)
        n13w.setAttribute('data-part', "navbar-mega-item")
        const n14 = document.createElement('i')
        n14.setAttribute('aria-hidden', "true")
        n13w.append(n14)
        const n15 = document.createElement('span')
        const n16 = document.createElement('b')
        const n17 = document.createTextNode('')
        n16.append(n17)
        n15.append(n16)
        const n18 = document.createElement('small')
        const n19 = document.createTextNode('')
        n18.append(n19)
        n15.append(n18)
        n13w.append(n15)
        const update = (next: any) => {
          x = next
          attr(n13w, 'href', '#' + x.id)
          attr(n13w, 'data-id', x.id)
          n13w.style.setProperty('--hue', text(x.hue))
          n13w.style.setProperty('--j', text(x.j))
          n17.data = text(x.title)
          n19.data = text(x.text)
        }
        update(x)
        return { node: n13, update }
      })
      n11.append(n12)
      n8.append(n11)
      const update = (next: any) => {
        m = next
        n10.data = text(m.label)
        n12list(m.items)
        if ('value' in n8) { const n8$value = m.id; queueMicrotask(() => { if ((n8 as any).value !== n8$value) (n8 as any).value = n8$value }) } else attr(n8, 'value', m.id)
      }
      update(m)
      return { node: n8, update }
    })
    n6.append(n7)
    const n20 = document.createComment('each')
    const n20list = keyed(n20, (l: any) => l.id, (l: any) => {
      const n21 = document.createElement('ui-navigation-menu-item')
      const n22 = document.createElement('ui-navigation-menu-link')
      const n22w = document.createElement('a')
      n22.append(n22w)
      n22w.setAttribute('data-part', "navbar-mega-link")
      const n23 = document.createTextNode('')
      n22w.append(n23)
      n21.append(n22)
      const update = (next: any) => {
        l = next
        attr(n22w, 'href', '#' + l.id)
        attr(n22w, 'data-id', l.t)
        n23.data = text(l.t)
        if ('value' in n21) { const n21$value = 'link-' + l.id; queueMicrotask(() => { if ((n21 as any).value !== n21$value) (n21 as any).value = n21$value }) } else attr(n21, 'value', 'link-' + l.id)
      }
      update(l)
      return { node: n21, update }
    })
    n6.append(n20)
    n1.append(n6)
    const n24 = document.createElement('div')
    n24.setAttribute('data-slot', "navbar-mega-end")
    const n25 = document.createElement('button')
    n25.setAttribute('type', "button")
    n25.setAttribute('data-slot', "button")
    n25.setAttribute('data-variant', "ghost")
    n25.setAttribute('data-size', "sm")
    n25.addEventListener('click', () => controller.navigate('sign-in'))
    const n26 = document.createTextNode("Sign in")
    n25.append(n26)
    n24.append(n25)
    const n27 = document.createElement('button')
    n27.setAttribute('type', "button")
    n27.setAttribute('data-slot', "button")
    n27.setAttribute('data-variant', "solid")
    n27.setAttribute('data-size', "sm")
    n27.addEventListener('click', () => controller.navigate('start'))
    const n28 = document.createTextNode('')
    n27.append(n28)
    n24.append(n27)
    const n29 = document.createElement('button')
    n29.setAttribute('type', "button")
    n29.setAttribute('data-slot', "navbar-mega-burger")
    n29.setAttribute('aria-label', "Menu")
    n29.addEventListener('click', () => controller.menu())
    const n30 = document.createElement('i')
    n29.append(n30)
    const n31 = document.createElement('i')
    n29.append(n31)
    n24.append(n29)
    n1.append(n24)
    const n32 = document.createElement('ui-navigation-menu-viewport')
    n32.setAttribute('data-part', "navbar-mega-panel")
    n1.append(n32)
    n0.append(n1)
    const n33 = document.createComment('if')
    const n33show = toggle(n33, () => {
      const n34 = document.createElement('div')
      n34.setAttribute('data-slot', "navbar-mega-sheet")
      const n35 = document.createComment('each')
      const n35list = keyed(n35, (m: any) => m.id, (m: any) => {
        const n36 = document.createElement('div')
        const n37 = document.createElement('h3')
        const n38 = document.createTextNode('')
        n37.append(n38)
        n36.append(n37)
        const n39 = document.createComment('each')
        const n39list = keyed(n39, (x: any) => x.id, (x: any) => {
          const n40 = document.createElement('button')
          n40.setAttribute('type', "button")
          n40.addEventListener('click', () => controller.navigate(x.id))
          const n41 = document.createTextNode('')
          n40.append(n41)
          const update = (next: any) => {
            x = next
            n41.data = text(x.title)
          }
          update(x)
          return { node: n40, update }
        })
        n36.append(n39)
        const update = (next: any) => {
          m = next
          n38.data = text(m.label)
          n39list(m.items)
        }
        update(m)
        return { node: n36, update }
      })
      n34.append(n35)
      const n42 = document.createElement('div')
      const n43 = document.createComment('each')
      const n43list = keyed(n43, (l: any) => l.id, (l: any) => {
        const n44 = document.createElement('button')
        n44.setAttribute('type', "button")
        n44.addEventListener('click', () => controller.navigate(l.t))
        const n45 = document.createTextNode('')
        n44.append(n45)
        const update = (next: any) => {
          l = next
          n45.data = text(l.t)
        }
        update(l)
        return { node: n44, update }
      })
      n42.append(n43)
      n34.append(n42)
      return { nodes: [n34], update: () => {
        n35list(state.menus)
        n43list(state.links)
      } }
    }, undefined)
    n0.append(n33)
    const n46 = document.createElement('div')
    n46.setAttribute('data-slot', "navbar-mega-page")
    n46.setAttribute('aria-hidden', "true")
    const n47 = document.createElement('i')
    n46.append(n47)
    const n48 = document.createElement('i')
    n46.append(n48)
    const n49 = document.createElement('i')
    n46.append(n49)
    n0.append(n46)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-open', state.open ? '' : undefined)
      attr(n0, 'data-mobile', state.mobile ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n4.data = text(state.mark)
      n5.data = text(state.brand)
      n7list(state.menus)
      n20list(state.links)
      n28.data = text(state.cta)
      attr(n29, 'aria-expanded', state.mobile ? 'true' : 'false')
      if ('sideOffset' in n32) { const n32$sideOffset = 12; queueMicrotask(() => { if ((n32 as any).sideOffset !== n32$sideOffset) (n32 as any).sideOffset = n32$sideOffset }) } else attr(n32, 'side-offset', 12)
      if ('value' in n1) { const n1$value = state.openId; queueMicrotask(() => { if ((n1 as any).value !== n1$value) (n1 as any).value = n1$value }) } else attr(n1, 'value', state.openId)
      n33show(Boolean(state.mobile))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'navbar-mega', controller: controller, agent: {'actions':{'show':'Open a menu’s panel: pass the menu id.','toggle':'Open a menu’s panel, or close it: pass the menu id.','menu':'Open or close the whole menu (narrow screens).','navigate':'Follow a link: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineNavbarMega(tag = 'us-navbar-mega') {
  if (!customElements.get(tag)) customElements.define(tag, NavbarMegaElement)
}
