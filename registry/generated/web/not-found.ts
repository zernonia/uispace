// Generated from registry/not-found/not-found.spec.mjs: edit the spec, then run `pnpm generate`.
// A 404 page with big digits that lean toward the pointer, a search field and a few places to go instead.
// <us-not-found>: set `code`, `title`, `subtitle`, `links`, `placeholder` as properties, listen for "find", "navigate" (the event's detail).
import { createNotFound, type PageLink } from '@uispace/core/blocks/not-found'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class NotFoundElement extends HTMLElement {

  #controller = createNotFound({
    code: undefined,
    title: undefined as unknown as string,
    subtitle: undefined,
    links: undefined,
    placeholder: undefined,
    onFind: (detail) => this.dispatchEvent(new CustomEvent('find', { detail })),
    onNavigate: (detail) => this.dispatchEvent(new CustomEvent('navigate', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #code?: string
  get code(): string | undefined { return this.#code }
  set code(value: string | undefined) {
    this.#code = value
    this.#controller.setCode(value)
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

  #links?: PageLink[]
  get links(): PageLink[] | undefined { return this.#links }
  set links(value: PageLink[] | undefined) {
    this.#links = value
    this.#controller.setLinks(value)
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
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "not-found")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "not-found-layout")
    const n2 = document.createElement('p')
    n2.setAttribute('data-slot', "not-found-code")
    const n3 = document.createElement('span')
    n3.setAttribute('data-slot', "sr-only")
    const n4 = document.createTextNode('')
    n3.append(n4)
    n2.append(n3)
    const n5 = document.createComment('each')
    const n5list = keyed(n5, (d: any) => d.id, (d: any) => {
      const n6 = document.createElement('span')
      n6.setAttribute('data-slot', "not-found-digit")
      n6.setAttribute('aria-hidden', "true")
      const n7 = document.createTextNode('')
      n6.append(n7)
      const update = (next: any) => {
        d = next
        n6.style.setProperty('--i', text(d.index))
        n7.data = text(d.d)
      }
      update(d)
      return { node: n6, update }
    })
    n2.append(n5)
    n1.append(n2)
    const n8 = document.createElement('h1')
    const n9 = document.createTextNode('')
    n8.append(n9)
    n1.append(n8)
    const n10 = document.createElement('p')
    n10.setAttribute('data-slot', "not-found-subtitle")
    const n11 = document.createTextNode('')
    n10.append(n11)
    n1.append(n10)
    const n12 = document.createElement('form')
    n12.setAttribute('data-slot', "not-found-search")
    n12.setAttribute('role', "search")
    const n13 = document.createElement('input')
    n13.setAttribute('type', "search")
    n13.setAttribute('name', "q")
    n13.setAttribute('aria-label', "Search the site")
    n12.append(n13)
    const n14 = document.createElement('button')
    n14.setAttribute('type', "submit")
    n14.setAttribute('data-slot', "button")
    n14.setAttribute('data-variant', "solid")
    const n15 = document.createTextNode("Search")
    n14.append(n15)
    n12.append(n14)
    n1.append(n12)
    const n16 = document.createComment('if')
    const n16show = toggle(n16, () => {
      const n17 = document.createElement('ul')
      n17.setAttribute('data-slot', "not-found-links")
      const n18 = document.createComment('each')
      const n18list = keyed(n18, (l: any) => l.id, (l: any) => {
        const n19 = document.createElement('li')
        const n20 = document.createElement('button')
        n20.setAttribute('type', "button")
        n20.setAttribute('data-slot', "not-found-link")
        n20.addEventListener('click', () => controller.navigate(l.id))
        const n21 = document.createElement('strong')
        const n22 = document.createTextNode('')
        n21.append(n22)
        n20.append(n21)
        const n23 = document.createElement('span')
        const n24 = document.createTextNode('')
        n23.append(n24)
        n20.append(n23)
        n19.append(n20)
        const update = (next: any) => {
          l = next
          n22.data = text(l.label)
          n24.data = text(l.text)
        }
        update(l)
        return { node: n19, update }
      })
      n17.append(n18)
      return { nodes: [n17], update: () => {
        n18list(state.links)
      } }
    }, undefined)
    n1.append(n16)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n4.data = text('Error ' + state.code)
      n5list(state.digits)
      n9.data = text(state.title)
      n11.data = text(state.subtitle)
      attr(n13, 'placeholder', state.placeholder)
      n16show(Boolean(state.links.length))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'not-found', controller: controller, agent: {'actions':{'navigate':'Go to one of the suggested places: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineNotFound(tag = 'us-not-found') {
  if (!customElements.get(tag)) customElements.define(tag, NotFoundElement)
}
