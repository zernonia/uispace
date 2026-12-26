// Generated from registry/footer-newsletter/footer-newsletter.spec.mjs: edit the spec, then run `pnpm generate`.
// A footer led by a newsletter sign-up that shakes on a bad address and thanks you on a good one, then link columns and a back-to-top button.
// <us-footer-newsletter>: set `brand`, `tagline`, `columns`, `note`, `heading`, `text`, `placeholder` as properties, listen for "subscribe", "navigate" (the event's detail).
import { createFooterNewsletter, type FooterColumn } from '@uispace/core/blocks/footer-newsletter'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class FooterNewsletterElement extends HTMLElement {

  #controller = createFooterNewsletter({
    brand: undefined as unknown as string,
    tagline: undefined,
    columns: [] as FooterColumn[],
    note: undefined,
    heading: undefined,
    text: undefined,
    placeholder: undefined,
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

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #text?: string
  get text(): string | undefined { return this.#text }
  set text(value: string | undefined) {
    this.#text = value
    this.#controller.setText(value)
  }

  #placeholder?: string
  get placeholder(): string | undefined { return this.#placeholder }
  set placeholder(value: string | undefined) {
    this.#placeholder = value
    this.#controller.setPlaceholder(value)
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
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "footer-newsletter-signup")
    const n2 = document.createElement('div')
    const n3 = document.createElement('h2')
    const n4 = document.createTextNode('')
    n3.append(n4)
    n2.append(n3)
    const n5 = document.createComment('if')
    const n5show = toggle(n5, () => {
      const n6 = document.createElement('p')
      const n7 = document.createTextNode('')
      n6.append(n7)
      return { nodes: [n6], update: () => {
        n7.data = text(state.text)
      } }
    }, undefined)
    n2.append(n5)
    n1.append(n2)
    const n8 = document.createComment('if')
    const n8show = toggle(n8, () => {
      const n9 = document.createElement('form')
      n9.setAttribute('data-slot', "footer-newsletter-form")
      n9.setAttribute('novalidate', "")
      const n10 = document.createElement('input')
      n10.setAttribute('type', "email")
      n10.setAttribute('name', "email")
      n10.setAttribute('autocomplete', "email")
      n10.setAttribute('aria-label', "Email address")
      n9.append(n10)
      const n11 = document.createElement('button')
      n11.setAttribute('type', "submit")
      n11.setAttribute('data-slot', "button")
      n11.setAttribute('data-variant', "solid")
      const n12 = document.createTextNode("Subscribe")
      n11.append(n12)
      n9.append(n11)
      const n13 = document.createElement('small')
      n13.setAttribute('aria-live', "polite")
      const n14 = document.createTextNode('')
      n13.append(n14)
      n9.append(n13)
      return { nodes: [n9], update: () => {
        attr(n10, 'placeholder', state.placeholder)
        attr(n10, 'aria-invalid', state.error ? 'true' : undefined)
        n14.data = text(state.error)
      } }
    }, () => {
      const n15 = document.createElement('p')
      n15.setAttribute('data-slot', "footer-newsletter-thanks")
      n15.setAttribute('role', "status")
      const n16 = document.createElement('i')
      n16.setAttribute('aria-hidden', "true")
      n15.append(n16)
      const n17 = document.createTextNode("Thanks! Check your inbox to confirm.")
      n15.append(n17)
      return { nodes: [n15], update: () => {
      } }
    })
    n1.append(n8)
    n0.append(n1)
    const n18 = document.createElement('div')
    n18.setAttribute('data-slot', "footer-newsletter-links")
    const n19 = document.createElement('div')
    n19.setAttribute('data-slot', "footer-newsletter-brand")
    const n20 = document.createElement('p')
    const n21 = document.createElement('i')
    n21.setAttribute('aria-hidden', "true")
    const n22 = document.createTextNode('')
    n21.append(n22)
    n20.append(n21)
    const n23 = document.createElement('b')
    const n24 = document.createTextNode('')
    n23.append(n24)
    n20.append(n23)
    n19.append(n20)
    const n25 = document.createElement('p')
    const n26 = document.createTextNode('')
    n25.append(n26)
    n19.append(n25)
    n18.append(n19)
    const n27 = document.createComment('each')
    const n27list = keyed(n27, (c: any) => c.id, (c: any) => {
      const n28 = document.createElement('nav')
      const n29 = document.createElement('h3')
      const n30 = document.createTextNode('')
      n29.append(n30)
      n28.append(n29)
      const n31 = document.createElement('ul')
      const n32 = document.createComment('each')
      const n32list = keyed(n32, (l: any) => l.id, (l: any) => {
        const n33 = document.createElement('li')
        const n34 = document.createElement('button')
        n34.setAttribute('type', "button")
        n34.addEventListener('click', () => controller.navigate(l.t))
        const n35 = document.createTextNode('')
        n34.append(n35)
        n33.append(n34)
        const update = (next: any) => {
          l = next
          n35.data = text(l.t)
        }
        update(l)
        return { node: n33, update }
      })
      n31.append(n32)
      n28.append(n31)
      const update = (next: any) => {
        c = next
        attr(n28, 'aria-label', c.title)
        n28.style.setProperty('--i', text(c.i))
        n30.data = text(c.title)
        n32list(c.links)
      }
      update(c)
      return { node: n28, update }
    })
    n18.append(n27)
    n0.append(n18)
    const n36 = document.createElement('div')
    n36.setAttribute('data-slot', "footer-newsletter-bottom")
    const n37 = document.createElement('small')
    const n38 = document.createTextNode("© ")
    n37.append(n38)
    const n39 = document.createTextNode('')
    n37.append(n39)
    const n40 = document.createTextNode(" ")
    n37.append(n40)
    const n41 = document.createTextNode('')
    n37.append(n41)
    const n42 = document.createComment('if')
    const n42show = toggle(n42, () => {
      const n43 = document.createElement('span')
      const n44 = document.createTextNode(" · ")
      n43.append(n44)
      const n45 = document.createTextNode('')
      n43.append(n45)
      return { nodes: [n43], update: () => {
        n45.data = text(state.note)
      } }
    }, undefined)
    n37.append(n42)
    n36.append(n37)
    const n46 = document.createElement('button')
    n46.setAttribute('type', "button")
    n46.setAttribute('data-slot', "footer-newsletter-top")
    n46.addEventListener('click', () => controller.top())
    const n47 = document.createTextNode("Back to top")
    n46.append(n47)
    const n48 = document.createElement('i')
    n48.setAttribute('aria-hidden', "true")
    n46.append(n48)
    n36.append(n46)
    n0.append(n36)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n4.data = text(state.heading)
      n5show(Boolean(state.text))
      n8show(Boolean(!state.done))
      n22.data = text(state.mark)
      n24.data = text(state.brand)
      n26.data = text(state.tagline)
      n27list(state.columns)
      n39.data = text(state.year)
      n41.data = text(state.brand)
      n42show(Boolean(state.note))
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
