// Generated from registry/footer-newsletter/footer-newsletter.spec.mjs: edit the spec, then run `pnpm generate`.
// A footer led by a newsletter sign-up that shakes on a bad address and thanks you on a good one, then link columns and a back-to-top button.
// <us-footer-newsletter>: set `brand`, `tagline`, `columns`, `note` as properties, listen for "subscribe", "navigate" (the event's detail).
import { createFooterNewsletter, type FooterColumn } from '@uispace/core/blocks/footer-newsletter'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class FooterNewsletterElement extends HTMLElement {

  #controller = createFooterNewsletter({
    brand: undefined as unknown as string,
    tagline: undefined,
    columns: [] as FooterColumn[],
    note: undefined,
    onSubscribe: (detail) => this.dispatchEvent(new CustomEvent('subscribe', { detail })),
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

  #tagline?: string
  get tagline(): string | undefined { return this.#tagline }
  set tagline(value: string | undefined) {
    this.#tagline = value
    this.#controller.setTagline(value)
  }

  #columns: FooterColumn[] = [] as FooterColumn[]
  get columns(): FooterColumn[] { return this.#columns }
  set columns(value: FooterColumn[]) {
    this.#columns = value
    this.#controller.setColumns(value)
  }

  #note?: string
  get note(): string | undefined { return this.#note }
  set note(value: string | undefined) {
    this.#note = value
    this.#controller.setNote(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('footer')
    n0.setAttribute('data-slot', "footer-newsletter")
    n0.setAttribute('data-block', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "footer-newsletter-signup")
    const n2 = document.createElement('div')
    const n3 = document.createElement('h2')
    const n4 = document.createTextNode("Get the monthly drop")
    n3.append(n4)
    n2.append(n3)
    const n5 = document.createElement('p')
    const n6 = document.createTextNode("New components, blocks and the stories behind them. One email a month.")
    n5.append(n6)
    n2.append(n5)
    n1.append(n2)
    const n7 = document.createComment('if')
    const n7show = toggle(n7, () => {
      const n8 = document.createElement('form')
      n8.setAttribute('data-slot', "footer-newsletter-form")
      n8.setAttribute('novalidate', "")
      const n9 = document.createElement('input')
      n9.setAttribute('type', "email")
      n9.setAttribute('name', "email")
      n9.setAttribute('autocomplete', "email")
      n9.setAttribute('placeholder', "you@company.com")
      n9.setAttribute('aria-label', "Email address")
      n8.append(n9)
      const n10 = document.createElement('button')
      n10.setAttribute('type', "submit")
      n10.setAttribute('data-slot', "button")
      n10.setAttribute('data-variant', "solid")
      const n11 = document.createTextNode("Subscribe")
      n10.append(n11)
      n8.append(n10)
      const n12 = document.createElement('small')
      n12.setAttribute('aria-live', "polite")
      const n13 = document.createTextNode('')
      n12.append(n13)
      n8.append(n12)
      return { nodes: [n8], update: () => {
        attr(n9, 'aria-invalid', state.error ? 'true' : undefined)
        n13.data = text(state.error)
      } }
    }, () => {
      const n14 = document.createElement('p')
      n14.setAttribute('data-slot', "footer-newsletter-thanks")
      n14.setAttribute('role', "status")
      const n15 = document.createElement('i')
      n15.setAttribute('aria-hidden', "true")
      n14.append(n15)
      const n16 = document.createTextNode("Thanks! Check your inbox to confirm.")
      n14.append(n16)
      return { nodes: [n14], update: () => {
      } }
    })
    n1.append(n7)
    n0.append(n1)
    const n17 = document.createElement('div')
    n17.setAttribute('data-slot', "footer-newsletter-links")
    const n18 = document.createElement('div')
    n18.setAttribute('data-slot', "footer-newsletter-brand")
    const n19 = document.createElement('p')
    const n20 = document.createElement('i')
    n20.setAttribute('aria-hidden', "true")
    const n21 = document.createTextNode('')
    n20.append(n21)
    n19.append(n20)
    const n22 = document.createElement('b')
    const n23 = document.createTextNode('')
    n22.append(n23)
    n19.append(n22)
    n18.append(n19)
    const n24 = document.createElement('p')
    const n25 = document.createTextNode('')
    n24.append(n25)
    n18.append(n24)
    n17.append(n18)
    const n26 = document.createComment('each')
    const n26list = keyed(n26, (c: any) => c.id, (c: any) => {
      const n27 = document.createElement('nav')
      const n28 = document.createElement('h3')
      const n29 = document.createTextNode('')
      n28.append(n29)
      n27.append(n28)
      const n30 = document.createElement('ul')
      const n31 = document.createComment('each')
      const n31list = keyed(n31, (l: any) => l.id, (l: any) => {
        const n32 = document.createElement('li')
        const n33 = document.createElement('button')
        n33.setAttribute('type', "button")
        n33.addEventListener('click', () => controller.navigate(l.t))
        const n34 = document.createTextNode('')
        n33.append(n34)
        n32.append(n33)
        const update = (next: any) => {
          l = next
          n34.data = text(l.t)
        }
        update(l)
        return { node: n32, update }
      })
      n30.append(n31)
      n27.append(n30)
      const update = (next: any) => {
        c = next
        attr(n27, 'aria-label', c.title)
        n27.style.setProperty('--i', text(c.i))
        n29.data = text(c.title)
        n31list(c.links)
      }
      update(c)
      return { node: n27, update }
    })
    n17.append(n26)
    n0.append(n17)
    const n35 = document.createElement('div')
    n35.setAttribute('data-slot', "footer-newsletter-bottom")
    const n36 = document.createElement('small')
    const n37 = document.createTextNode("© ")
    n36.append(n37)
    const n38 = document.createTextNode('')
    n36.append(n38)
    const n39 = document.createTextNode(" ")
    n36.append(n39)
    const n40 = document.createTextNode('')
    n36.append(n40)
    const n41 = document.createComment('if')
    const n41show = toggle(n41, () => {
      const n42 = document.createElement('span')
      const n43 = document.createTextNode(" · ")
      n42.append(n43)
      const n44 = document.createTextNode('')
      n42.append(n44)
      return { nodes: [n42], update: () => {
        n44.data = text(state.note)
      } }
    }, undefined)
    n36.append(n41)
    n35.append(n36)
    const n45 = document.createElement('button')
    n45.setAttribute('type', "button")
    n45.setAttribute('data-slot', "footer-newsletter-top")
    n45.addEventListener('click', () => controller.top())
    const n46 = document.createTextNode("Back to top")
    n45.append(n46)
    const n47 = document.createElement('i')
    n47.setAttribute('aria-hidden', "true")
    n45.append(n47)
    n35.append(n45)
    n0.append(n35)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n7show(Boolean(!state.done))
      n21.data = text(state.mark)
      n23.data = text(state.brand)
      n25.data = text(state.tagline)
      n26list(state.columns)
      n38.data = text(state.year)
      n40.data = text(state.brand)
      n41show(Boolean(state.note))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'footer-newsletter', controller: controller, agent: {'actions':{'navigate':'Follow a footer link: pass its label.','top':'Scroll back to the top of the page.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFooterNewsletter(tag = 'us-footer-newsletter') {
  if (!customElements.get(tag)) customElements.define(tag, FooterNewsletterElement)
}
