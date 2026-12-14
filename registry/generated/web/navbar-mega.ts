// Generated from registry/navbar-mega/navbar-mega.spec.mjs: edit the spec, then run `pnpm generate`.
// A navigation bar whose menus share one panel: moving between them slides the content and resizes the panel; on narrow screens it folds into a menu button.
// <us-navbar-mega>: set `brand`, `menus`, `links`, `cta` as properties, listen for "navigate" (the event's detail).
import { createNavbarMega, type MegaMenu } from '@uispace/core/blocks/navbar-mega'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class NavbarMegaElement extends HTMLElement {

  #given?: Node[]
  #controller = createNavbarMega({
    brand: undefined as unknown as string,
    menus: [] as MegaMenu[],
    links: undefined,
    cta: undefined,
    onNavigate: (detail) => this.dispatchEvent(new CustomEvent('navigate', { detail })),
  })
  #unsubscribe?: () => void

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
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "navbar-mega")
    n0.setAttribute('data-block', "")
    root = n0
    const n1 = document.createElement('nav')
    n1.setAttribute('data-slot', "navbar-mega-bar")
    n1.setAttribute('aria-label', "Main")
    n1.addEventListener('pointerleave', () => controller.leave())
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
    const n6 = document.createElement('ul')
    n6.setAttribute('data-slot', "navbar-mega-menus")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (m: any) => m.id, (m: any) => {
      const n8 = document.createElement('li')
      const n9 = document.createElement('button')
      n9.setAttribute('type', "button")
      n9.setAttribute('data-slot', "navbar-mega-trigger")
      n9.addEventListener('pointerenter', () => controller.show(m.id))
      n9.addEventListener('click', () => controller.toggle(m.id))
      const n10 = document.createTextNode('')
      n9.append(n10)
      const n11 = document.createElement('i')
      n11.setAttribute('aria-hidden', "true")
      n9.append(n11)
      n8.append(n9)
      const update = (next: any) => {
        m = next
        attr(n9, 'aria-expanded', m.on ? 'true' : 'false')
        n10.data = text(m.label)
      }
      update(m)
      return { node: n8, update }
    })
    n6.append(n7)
    const n12 = document.createComment('each')
    const n12list = keyed(n12, (l: any) => l.id, (l: any) => {
      const n13 = document.createElement('li')
      const n14 = document.createElement('button')
      n14.setAttribute('type', "button")
      n14.setAttribute('data-slot', "navbar-mega-trigger")
      n14.addEventListener('pointerenter', () => controller.leave())
      n14.addEventListener('click', () => controller.navigate(l.t))
      const n15 = document.createTextNode('')
      n14.append(n15)
      n13.append(n14)
      const update = (next: any) => {
        l = next
        n15.data = text(l.t)
      }
      update(l)
      return { node: n13, update }
    })
    n6.append(n12)
    n1.append(n6)
    const n16 = document.createElement('div')
    n16.setAttribute('data-slot', "navbar-mega-end")
    const n17 = document.createElement('button')
    n17.setAttribute('type', "button")
    n17.setAttribute('data-slot', "button")
    n17.setAttribute('data-variant', "ghost")
    n17.setAttribute('data-size', "sm")
    n17.addEventListener('click', () => controller.navigate('sign-in'))
    const n18 = document.createTextNode("Sign in")
    n17.append(n18)
    n16.append(n17)
    const n19 = document.createElement('button')
    n19.setAttribute('type', "button")
    n19.setAttribute('data-slot', "button")
    n19.setAttribute('data-variant', "solid")
    n19.setAttribute('data-size', "sm")
    n19.addEventListener('click', () => controller.navigate('start'))
    const n20 = document.createTextNode('')
    n19.append(n20)
    n16.append(n19)
    const n21 = document.createElement('button')
    n21.setAttribute('type', "button")
    n21.setAttribute('data-slot', "navbar-mega-burger")
    n21.setAttribute('aria-label', "Menu")
    n21.addEventListener('click', () => controller.menu())
    const n22 = document.createElement('i')
    n21.append(n22)
    const n23 = document.createElement('i')
    n21.append(n23)
    n16.append(n21)
    n1.append(n16)
    const n24 = document.createElement('div')
    n24.setAttribute('data-slot', "navbar-mega-panel")
    n24.setAttribute('role', "presentation")
    n24.addEventListener('pointerenter', () => controller.stay())
    const n25 = document.createComment('each')
    const n25list = keyed(n25, (p: any) => p.id, (p: any) => {
      const n26 = document.createElement('div')
      n26.setAttribute('data-slot', "navbar-mega-content")
      n26.setAttribute('role', "region")
      const n27 = document.createComment('each')
      const n27list = keyed(n27, (x: any) => x.id, (x: any) => {
        const n28 = document.createElement('button')
        n28.setAttribute('type', "button")
        n28.setAttribute('data-slot', "navbar-mega-item")
        n28.addEventListener('click', () => controller.navigate(x.id))
        const n29 = document.createElement('i')
        n29.setAttribute('aria-hidden', "true")
        n28.append(n29)
        const n30 = document.createElement('span')
        const n31 = document.createElement('b')
        const n32 = document.createTextNode('')
        n31.append(n32)
        n30.append(n31)
        const n33 = document.createElement('small')
        const n34 = document.createTextNode('')
        n33.append(n34)
        n30.append(n33)
        n28.append(n30)
        const update = (next: any) => {
          x = next
          n28.style.setProperty('--hue', text(x.hue))
          n28.style.setProperty('--j', text(x.j))
          n32.data = text(x.title)
          n34.data = text(x.text)
        }
        update(x)
        return { node: n28, update }
      })
      n26.append(n27)
      const update = (next: any) => {
        p = next
        attr(n26, 'data-dir', state.dir)
        attr(n26, 'aria-label', p.label)
        n27list(p.items)
      }
      update(p)
      return { node: n26, update }
    })
    n24.append(n25)
    n1.append(n24)
    n0.append(n1)
    const n35 = document.createComment('if')
    const n35show = toggle(n35, () => {
      const n36 = document.createElement('div')
      n36.setAttribute('data-slot', "navbar-mega-sheet")
      const n37 = document.createComment('each')
      const n37list = keyed(n37, (m: any) => m.id, (m: any) => {
        const n38 = document.createElement('div')
        const n39 = document.createElement('h3')
        const n40 = document.createTextNode('')
        n39.append(n40)
        n38.append(n39)
        const n41 = document.createComment('each')
        const n41list = keyed(n41, (x: any) => x.id, (x: any) => {
          const n42 = document.createElement('button')
          n42.setAttribute('type', "button")
          n42.addEventListener('click', () => controller.navigate(x.id))
          const n43 = document.createTextNode('')
          n42.append(n43)
          const update = (next: any) => {
            x = next
            n43.data = text(x.title)
          }
          update(x)
          return { node: n42, update }
        })
        n38.append(n41)
        const update = (next: any) => {
          m = next
          n40.data = text(m.label)
          n41list(m.items)
        }
        update(m)
        return { node: n38, update }
      })
      n36.append(n37)
      const n44 = document.createElement('div')
      const n45 = document.createComment('each')
      const n45list = keyed(n45, (l: any) => l.id, (l: any) => {
        const n46 = document.createElement('button')
        n46.setAttribute('type', "button")
        n46.addEventListener('click', () => controller.navigate(l.t))
        const n47 = document.createTextNode('')
        n46.append(n47)
        const update = (next: any) => {
          l = next
          n47.data = text(l.t)
        }
        update(l)
        return { node: n46, update }
      })
      n44.append(n45)
      n36.append(n44)
      return { nodes: [n36], update: () => {
        n37list(state.menus)
        n45list(state.links)
      } }
    }, undefined)
    n0.append(n35)
    const n48 = document.createElement('div')
    n48.setAttribute('data-slot', "navbar-mega-page")
    n48.setAttribute('aria-hidden', "true")
    const n49 = document.createElement('i')
    n48.append(n49)
    const n50 = document.createElement('i')
    n48.append(n50)
    const n51 = document.createElement('i')
    n48.append(n51)
    n0.append(n48)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-open', state.open ? '' : undefined)
      attr(n0, 'data-mobile', state.mobile ? '' : undefined)
      n4.data = text(state.mark)
      n5.data = text(state.brand)
      n7list(state.menus)
      n12list(state.links)
      n20.data = text(state.cta)
      attr(n21, 'aria-expanded', state.mobile ? 'true' : 'false')
      n25list(state.panel)
      n35show(Boolean(state.mobile))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'navbar-mega', controller: controller, agent: {'actions':{'show':'Open a menu’s panel: pass the menu id.','toggle':'Open a menu’s panel, or close it: pass the menu id.','menu':'Open or close the whole menu (narrow screens).','navigate':'Follow a link: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineNavbarMega(tag = 'us-navbar-mega') {
  if (!customElements.get(tag)) customElements.define(tag, NavbarMegaElement)
}
