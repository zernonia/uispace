// Generated from registry/footer-columns/footer-columns.spec.mjs: edit the spec, then run `pnpm generate`.
// A footer with the brand and a line about it, columns of links, and a bottom row with the legal line and social links.
// <us-footer-columns>: set `brand`, `tagline`, `columns`, `legal`, `social` as properties, listen for  (the event's detail).
import { createFooterColumns, type FooterColumn } from '@uispace/core/blocks/footer-columns'
import { attr, keyed, text } from '@uispace/web/render'

export class FooterColumnsElement extends HTMLElement {

  #controller = createFooterColumns({
    brand: undefined as unknown as string,
    tagline: undefined,
    columns: [] as FooterColumn[],
    legal: undefined,
    social: undefined,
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

  #legal?: string
  get legal(): string | undefined { return this.#legal }
  set legal(value: string | undefined) {
    this.#legal = value
    this.#controller.setLegal(value)
  }

  #social?: string[]
  get social(): string[] | undefined { return this.#social }
  set social(value: string[] | undefined) {
    this.#social = value
    this.#controller.setSocial(value)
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
    n0.setAttribute('data-slot', "footer-columns")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "footer-columns-top")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "footer-columns-brand")
    const n3 = document.createElement('b')
    const n4 = document.createElement('i')
    n4.setAttribute('aria-hidden', "true")
    n3.append(n4)
    const n5 = document.createTextNode('')
    n3.append(n5)
    n2.append(n3)
    const n6 = document.createElement('p')
    const n7 = document.createTextNode('')
    n6.append(n7)
    n2.append(n6)
    n1.append(n2)
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (c: any) => c.id, (c: any) => {
      const n9 = document.createElement('nav')
      n9.setAttribute('data-slot', "footer-columns-column")
      const n10 = document.createElement('h3')
      const n11 = document.createTextNode('')
      n10.append(n11)
      n9.append(n10)
      const n12 = document.createElement('ul')
      const n13 = document.createComment('each')
      const n13list = keyed(n13, (l: any) => l, (l: any) => {
        const n14 = document.createElement('li')
        const n15 = document.createElement('a')
        const n16 = document.createTextNode('')
        n15.append(n16)
        n14.append(n15)
        const update = (next: any) => {
          l = next
          attr(n15, 'href', '#' + l.toLowerCase().replace(/\s+/g, '-'))
          n16.data = text(l)
        }
        update(l)
        return { node: n14, update }
      })
      n12.append(n13)
      n9.append(n12)
      const update = (next: any) => {
        c = next
        attr(n9, 'aria-label', c.title)
        n11.data = text(c.title)
        n13list(c.links)
      }
      update(c)
      return { node: n9, update }
    })
    n1.append(n8)
    n0.append(n1)
    const n17 = document.createElement('div')
    n17.setAttribute('data-slot', "footer-columns-bottom")
    const n18 = document.createElement('small')
    const n19 = document.createTextNode('')
    n18.append(n19)
    n17.append(n18)
    const n20 = document.createElement('span')
    n20.setAttribute('data-slot', "footer-columns-social")
    const n21 = document.createComment('each')
    const n21list = keyed(n21, (n: any) => n, (n: any) => {
      const n22 = document.createElement('a')
      const update = (next: any) => {
        n = next
        attr(n22, 'href', '#' + n.toLowerCase())
        attr(n22, 'aria-label', n)
        attr(n22, 'data-icon', n.toLowerCase())
      }
      update(n)
      return { node: n22, update }
    })
    n20.append(n21)
    n17.append(n20)
    n0.append(n17)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n5.data = text(state.brand)
      n7.data = text(state.tagline)
      n8list(state.columns)
      n19.data = text(state.legal)
      n21list(state.social)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'footer-columns', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFooterColumns(tag = 'us-footer-columns') {
  if (!customElements.get(tag)) customElements.define(tag, FooterColumnsElement)
}
