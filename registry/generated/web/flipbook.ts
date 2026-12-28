// Generated from registry/flipbook/flipbook.spec.mjs: edit the spec, then run `pnpm generate`.
// A magazine whose pages fold and curl under your finger. Pull a corner, press a page or use the arrow keys; two pages side by side, or one on a phone.
// <us-flipbook>: set `pages`, `page`, `ratio`, `label` as properties, listen for "pagechange" (the event's detail).
import { createFlipbook, type FlipPage } from '@uispace/core/flipbook'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class FlipbookElement extends HTMLElement {
  renderSheet?: (leaf: FlipPage) => Node | string
  #controller = createFlipbook({
    pages: [] as FlipPage[],
    page: undefined,
    ratio: undefined,
    label: undefined,
    onPageChange: (detail) => this.dispatchEvent(new CustomEvent('pagechange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #pages: FlipPage[] = [] as FlipPage[]
  get pages(): FlipPage[] { return this.#pages }
  set pages(value: FlipPage[]) {
    this.#pages = value
    this.#controller.setPages(value)
  }

  #page?: number
  get page(): number | undefined { return this.#page }
  set page(value: number | undefined) {
    this.#page = value
    this.#controller.setPage(value)
  }

  #ratio?: number
  get ratio(): number | undefined { return this.#ratio }
  set ratio(value: number | undefined) {
    this.#ratio = value
    this.#controller.setRatio(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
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
    n0.setAttribute('data-slot', "flipbook")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "flipbook-stage")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (p: any) => p.id, (p: any) => {
      const n3 = document.createElement('article')
      n3.setAttribute('data-slot', "flipbook-page")
      const n4 = document.createElement('span')
      n4.style.display = 'contents'
      const n4render = this.renderSheet
      const n4fallback = n4render ? undefined : (() => {
        const n5 = document.createComment('if')
        const n5show = toggle(n5, () => {
          const n6 = document.createElement('img')
          n6.setAttribute('draggable', "false")
          n6.setAttribute('decoding', "async")
          return { nodes: [n6], update: () => {
            attr(n6, 'src', p.image ?? '')
            attr(n6, 'alt', p.alt ?? '')
          } }
        }, undefined)
        const n7 = document.createComment('if')
        const n7show = toggle(n7, () => {
          const n8 = document.createElement('div')
          n8.setAttribute('data-slot', "flipbook-words")
          const n9 = document.createComment('if')
          const n9show = toggle(n9, () => {
            const n10 = document.createElement('small')
            const n11 = document.createTextNode('')
            n10.append(n11)
            return { nodes: [n10], update: () => {
              n11.data = text(p.eyebrow ?? '')
            } }
          }, undefined)
          n8.append(n9)
          const n12 = document.createComment('if')
          const n12show = toggle(n12, () => {
            const n13 = document.createElement('h3')
            const n14 = document.createTextNode('')
            n13.append(n14)
            return { nodes: [n13], update: () => {
              n14.data = text(p.title ?? '')
            } }
          }, undefined)
          n8.append(n12)
          const n15 = document.createComment('if')
          const n15show = toggle(n15, () => {
            const n16 = document.createElement('p')
            const n17 = document.createTextNode('')
            n16.append(n17)
            return { nodes: [n16], update: () => {
              n17.data = text(p.text ?? '')
            } }
          }, undefined)
          n8.append(n15)
          return { nodes: [n8], update: () => {
            n9show(Boolean(p.eyebrow))
            n12show(Boolean(p.title))
            n15show(Boolean(p.text))
          } }
        }, undefined)
        n4.append(n5, n7)
        return () => {
          n5show(Boolean(p.image))
          n7show(Boolean(p.eyebrow || p.title || p.text))
        }
      })()
      let n4last: unknown
      n3.append(n4)
      const update = (next: any) => {
        p = next
        attr(n3, 'data-index', state.pages.indexOf(p))
        attr(n3, 'data-tinted', p.color ? '' : undefined)
        attr(n3, 'data-full', p.image && !p.text ? '' : undefined)
        n3.style.setProperty('--tint', text(p.color ?? ''))
        if (n4render && n4last !== (p)) {
          n4last = p
          n4.replaceChildren(...[n4render(p)].flat())
        }
        n4fallback?.()
      }
      update(p)
      return { node: n3, update }
    })
    n1.append(n2)
    const n18 = document.createElement('div')
    n18.setAttribute('data-slot', "flipbook-paper")
    n18.setAttribute('aria-hidden', "true")
    n1.append(n18)
    const n19 = document.createElement('div')
    n19.setAttribute('data-slot', "flipbook-cast")
    n19.setAttribute('aria-hidden', "true")
    const n20 = document.createElement('i')
    n19.append(n20)
    n1.append(n19)
    const n21 = document.createElement('div')
    n21.setAttribute('data-slot', "flipbook-gloss")
    n21.setAttribute('aria-hidden', "true")
    const n22 = document.createElement('i')
    n21.append(n22)
    n1.append(n21)
    n0.append(n1)
    const n23 = document.createElement('footer')
    n23.setAttribute('data-slot', "flipbook-foot")
    const n24 = document.createElement('button')
    n24.setAttribute('type', "button")
    n24.setAttribute('data-slot', "flipbook-step")
    n24.setAttribute('aria-label', "Previous page")
    n24.addEventListener('click', () => controller.previous())
    const n25 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n25.setAttribute('viewBox', "0 0 16 16")
    n25.setAttribute('aria-hidden', "true")
    const n26 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n26.setAttribute('d', "m9.500 4-4 4 4 4")
    n25.append(n26)
    n24.append(n25)
    n23.append(n24)
    const n27 = document.createElement('span')
    n27.setAttribute('aria-hidden', "true")
    const n28 = document.createTextNode('')
    n27.append(n28)
    n23.append(n27)
    const n29 = document.createElement('span')
    n29.setAttribute('data-slot', "sr-only")
    n29.setAttribute('role', "status")
    const n30 = document.createTextNode('')
    n29.append(n30)
    n23.append(n29)
    const n31 = document.createElement('button')
    n31.setAttribute('type', "button")
    n31.setAttribute('data-slot', "flipbook-step")
    n31.setAttribute('aria-label', "Next page")
    n31.addEventListener('click', () => controller.next())
    const n32 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n32.setAttribute('viewBox', "0 0 16 16")
    n32.setAttribute('aria-hidden', "true")
    const n33 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n33.setAttribute('d', "m6.500 4 4 4-4 4")
    n32.append(n33)
    n31.append(n32)
    n23.append(n31)
    n0.append(n23)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'class', (this.className || undefined))
      n2list(state.pages)
      n24.toggleAttribute('disabled', Boolean(state.first))
      n28.data = text(state.place)
      n30.data = text(state.said)
      n31.toggleAttribute('disabled', Boolean(state.final))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'flipbook', controller: controller, agent: {'actions':{'next':'Turn to the next page.','previous':'Turn back a page.','open':'Open at a page: pass its number, from 0.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFlipbook(tag = 'us-flipbook') {
  if (!customElements.get(tag)) customElements.define(tag, FlipbookElement)
}
