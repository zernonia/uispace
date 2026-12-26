// Generated from registry/faq-search/faq-search.spec.mjs: edit the spec, then run `pnpm generate`.
// Questions with a search field: typing filters them and marks the words that matched; answers ease open and shut.
// <us-faq-search>: set `title`, `subtitle`, `items`, `placeholder` as properties, listen for  (the event's detail).
import { createFaqSearch, type FaqEntry } from '@uispace/core/blocks/faq-search'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class FaqSearchElement extends HTMLElement {

  #controller = createFaqSearch({
    title: undefined as unknown as string,
    subtitle: undefined,
    items: [] as FaqEntry[],
    placeholder: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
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

  #items: FaqEntry[] = [] as FaqEntry[]
  get items(): FaqEntry[] { return this.#items }
  set items(value: FaqEntry[]) {
    this.#items = value
    this.#controller.setItems(value)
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
    n0.setAttribute('data-slot', "faq-search")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "block-head")
    const n2 = document.createElement('h2')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('p')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    n0.append(n1)
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "faq-search-body")
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "faq-search-field")
    const n8 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n8.setAttribute('viewBox', "0 0 24 24")
    n8.setAttribute('fill', "none")
    n8.setAttribute('stroke', "currentColor")
    n8.setAttribute('stroke-width', "2")
    n8.setAttribute('aria-hidden', "true")
    const n9 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
    n9.setAttribute('cx', "11")
    n9.setAttribute('cy', "11")
    n9.setAttribute('r', "7")
    n8.append(n9)
    const n10 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n10.setAttribute('d', "m20 20-3.5-3.5")
    n8.append(n10)
    n7.append(n8)
    const n11 = document.createElement('input')
    n11.setAttribute('type', "search")
    n11.setAttribute('data-slot', "faq-search-input")
    n11.setAttribute('aria-label', "Search questions")
    n11.setAttribute('autocomplete', "off")
    n7.append(n11)
    const n12 = document.createComment('if')
    const n12show = toggle(n12, () => {
      const n13 = document.createElement('button')
      n13.setAttribute('type', "button")
      n13.setAttribute('data-slot', "faq-search-clear")
      n13.setAttribute('aria-label', "Clear search")
      n13.addEventListener('click', () => controller.clear())
      const n14 = document.createTextNode("×")
      n13.append(n14)
      return { nodes: [n13], update: () => {
      } }
    }, undefined)
    n7.append(n12)
    n6.append(n7)
    const n15 = document.createElement('p')
    n15.setAttribute('data-slot', "faq-search-count")
    n15.setAttribute('role', "status")
    const n16 = document.createTextNode('')
    n15.append(n16)
    n6.append(n15)
    const n17 = document.createElement('div')
    n17.setAttribute('data-slot', "faq-search-list")
    const n18 = document.createComment('each')
    const n18list = keyed(n18, (f: any) => f.id, (f: any) => {
      const n19 = document.createElement('div')
      n19.setAttribute('data-slot', "faq-search-item")
      const n20 = document.createElement('h3')
      const n21 = document.createElement('button')
      n21.setAttribute('type', "button")
      n21.setAttribute('data-slot', "faq-search-question")
      n21.addEventListener('click', () => controller.toggle(f.id))
      const n22 = document.createElement('span')
      const n23 = document.createComment('each')
      const n23list = keyed(n23, (p: any) => p.id, (p: any) => {
        const n24 = document.createElement('span')
        const n25 = document.createTextNode('')
        n24.append(n25)
        const update = (next: any) => {
          p = next
          attr(n24, 'data-hit', p.hit ? '' : undefined)
          n25.data = text(p.text)
        }
        update(p)
        return { node: n24, update }
      })
      n22.append(n23)
      n21.append(n22)
      const n26 = document.createElement('i')
      n26.setAttribute('aria-hidden', "true")
      n21.append(n26)
      n20.append(n21)
      n19.append(n20)
      const n27 = document.createElement('div')
      n27.setAttribute('data-slot', "faq-search-answer")
      const n28 = document.createElement('div')
      const n29 = document.createElement('p')
      const n30 = document.createComment('each')
      const n30list = keyed(n30, (p: any) => p.id, (p: any) => {
        const n31 = document.createElement('span')
        const n32 = document.createTextNode('')
        n31.append(n32)
        const update = (next: any) => {
          p = next
          attr(n31, 'data-hit', p.hit ? '' : undefined)
          n32.data = text(p.text)
        }
        update(p)
        return { node: n31, update }
      })
      n29.append(n30)
      n28.append(n29)
      n27.append(n28)
      n19.append(n27)
      const update = (next: any) => {
        f = next
        attr(n19, 'data-open', f.open ? '' : undefined)
        n19.style.setProperty('--i', text(f.index))
        attr(n21, 'aria-expanded', f.open ? 'true' : 'false')
        n23list(f.question)
        n30list(f.answer)
      }
      update(f)
      return { node: n19, update }
    })
    n17.append(n18)
    n6.append(n17)
    const n33 = document.createComment('if')
    const n33show = toggle(n33, () => {
      const n34 = document.createElement('div')
      n34.setAttribute('data-slot', "faq-search-empty")
      const n35 = document.createElement('p')
      const n36 = document.createTextNode("No questions match “")
      n35.append(n36)
      const n37 = document.createTextNode('')
      n35.append(n37)
      const n38 = document.createTextNode("”.")
      n35.append(n38)
      n34.append(n35)
      const n39 = document.createElement('button')
      n39.setAttribute('type', "button")
      n39.setAttribute('data-slot', "button")
      n39.setAttribute('data-variant', "outline")
      n39.addEventListener('click', () => controller.clear())
      const n40 = document.createTextNode("Clear search")
      n39.append(n40)
      n34.append(n39)
      return { nodes: [n34], update: () => {
        n37.data = text(state.query)
      } }
    }, undefined)
    n6.append(n33)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.title)
      n5.data = text(state.subtitle)
      attr(n11, 'placeholder', state.placeholder)
      n12show(Boolean(state.query))
      n16.data = text(state.count)
      n18list(state.rows)
      n33show(Boolean(state.empty))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'faq-search', controller: controller, agent: {'actions':{'toggle':'Open or close an answer: pass the question id.','clear':'Clear the search.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFaqSearch(tag = 'us-faq-search') {
  if (!customElements.get(tag)) customElements.define(tag, FaqSearchElement)
}
