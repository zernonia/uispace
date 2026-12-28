// Generated from registry/masonry/masonry.spec.mjs: edit the spec, then run `pnpm generate`.
// Photos, notes and cards of any height in even columns, with no gaps. Tiles glide to their new places when you filter, add or resize, and more load as you near the end.
// <us-masonry>: set `items`, `columnWidth`, `maxColumns`, `gap`, `pack`, `label` as properties, listen for "endreached" (the event's detail).
import { createMasonry, type MasonryItem, type MasonryPack } from '@uispace/core/masonry'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class MasonryElement extends HTMLElement {
  renderItem?: (item: MasonryItem) => Node | string
  #controller = createMasonry({
    items: [] as MasonryItem[],
    columnWidth: undefined,
    maxColumns: undefined,
    gap: undefined,
    pack: undefined,
    label: undefined,
    onEndReached: (detail) => this.dispatchEvent(new CustomEvent('endreached', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: MasonryItem[] = [] as MasonryItem[]
  get items(): MasonryItem[] { return this.#items }
  set items(value: MasonryItem[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #columnWidth?: number
  get columnWidth(): number | undefined { return this.#columnWidth }
  set columnWidth(value: number | undefined) {
    this.#columnWidth = value
    this.#controller.setColumnWidth(value)
  }

  #maxColumns?: number
  get maxColumns(): number | undefined { return this.#maxColumns }
  set maxColumns(value: number | undefined) {
    this.#maxColumns = value
    this.#controller.setMaxColumns(value)
  }

  #gap?: number
  get gap(): number | undefined { return this.#gap }
  set gap(value: number | undefined) {
    this.#gap = value
    this.#controller.setGap(value)
  }

  #pack?: MasonryPack
  get pack(): MasonryPack | undefined { return this.#pack }
  set pack(value: MasonryPack | undefined) {
    this.#pack = value
    this.#controller.setPack(value)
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
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "masonry")
    n0.setAttribute('role', "list")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (x: any) => x.id, (x: any) => {
      const n2 = document.createElement('div')
      n2.setAttribute('data-slot', "masonry-item")
      n2.setAttribute('role', "listitem")
      const n3 = document.createElement('span')
      n3.style.display = 'contents'
      const n3render = this.renderItem
      const n3fallback = n3render ? undefined : (() => {
        const n4 = document.createElement('article')
        n4.setAttribute('data-slot', "masonry-card")
        const n5 = document.createComment('if')
        const n5show = toggle(n5, () => {
          const n6 = document.createElement('img')
          n6.setAttribute('data-slot', "masonry-image")
          n6.setAttribute('draggable', "false")
          n6.setAttribute('decoding', "async")
          return { nodes: [n6], update: () => {
            attr(n6, 'src', x.image ?? '')
            attr(n6, 'alt', x.alt ?? '')
            attr(n6, 'width', x.width)
            attr(n6, 'height', x.height)
          } }
        }, undefined)
        n4.append(n5)
        const n7 = document.createComment('if')
        const n7show = toggle(n7, () => {
          const n8 = document.createElement('div')
          n8.setAttribute('data-slot', "masonry-words")
          const n9 = document.createComment('if')
          const n9show = toggle(n9, () => {
            const n10 = document.createElement('b')
            n10.setAttribute('data-slot', "masonry-title")
            const n11 = document.createTextNode('')
            n10.append(n11)
            return { nodes: [n10], update: () => {
              n11.data = text(x.title ?? '')
            } }
          }, undefined)
          n8.append(n9)
          const n12 = document.createComment('if')
          const n12show = toggle(n12, () => {
            const n13 = document.createElement('p')
            n13.setAttribute('data-slot', "masonry-text")
            const n14 = document.createTextNode('')
            n13.append(n14)
            return { nodes: [n13], update: () => {
              n14.data = text(x.text ?? '')
            } }
          }, undefined)
          n8.append(n12)
          const n15 = document.createComment('if')
          const n15show = toggle(n15, () => {
            const n16 = document.createElement('small')
            n16.setAttribute('data-slot', "masonry-meta")
            const n17 = document.createTextNode('')
            n16.append(n17)
            return { nodes: [n16], update: () => {
              n17.data = text(x.meta ?? '')
            } }
          }, undefined)
          n8.append(n15)
          return { nodes: [n8], update: () => {
            n9show(Boolean(x.title))
            n12show(Boolean(x.text))
            n15show(Boolean(x.meta))
          } }
        }, undefined)
        n4.append(n7)
        const n18 = document.createComment('if')
        const n18show = toggle(n18, () => {
          const n19 = document.createElement('a')
          n19.setAttribute('data-slot', "masonry-link")
          return { nodes: [n19], update: () => {
            attr(n19, 'href', x.href ?? '')
            attr(n19, 'aria-label', x.title ?? x.alt ?? 'Open')
          } }
        }, undefined)
        n4.append(n18)
        n3.append(n4)
        return () => {
          attr(n4, 'data-tinted', x.color ? '' : undefined)
          n4.style.setProperty('--tint', text(x.color ?? ''))
          n5show(Boolean(x.image))
          n7show(Boolean(x.title || x.text || x.meta))
          n18show(Boolean(x.href))
        }
      })()
      let n3last: unknown
      n2.append(n3)
      const update = (next: any) => {
        x = next
        attr(n2, 'data-id', x.id)
        if (n3render && n3last !== (x)) {
          n3last = x
          n3.replaceChildren(...[n3render(x)].flat())
        }
        n3fallback?.()
      }
      update(x)
      return { node: n2, update }
    })
    n0.append(n1)
    const n20 = document.createElement('span')
    n20.setAttribute('data-slot', "masonry-end")
    n20.setAttribute('aria-hidden', "true")
    n0.append(n20)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label || undefined)
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--masonry-min', text(state.min))
      n0.style.setProperty('--masonry-gap', text(state.gap))
      n1list(state.items)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'masonry', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineMasonry(tag = 'us-masonry') {
  if (!customElements.get(tag)) customElements.define(tag, MasonryElement)
}
