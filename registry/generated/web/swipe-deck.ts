// Generated from registry/swipe-deck/swipe-deck.spec.mjs: edit the spec, then run `pnpm generate`.
// A stack of cards you throw left or right; the stack behind follows your drag and undo flies a card back in.
// <uv-swipe-deck>: set `items` as properties, listen for "swipe", "undo" (the event's detail); children fill slot="empty".
import { createSwipeDeck, type SwipeDeckItem, type SwipeDeckSwipe } from '@uiverse/core/swipe-deck'
import { attr, keyed, slotted, toggle } from '@uiverse/web/render'

export class SwipeDeckElement extends HTMLElement {
  renderCard?: (item: SwipeDeckItem) => Node | string
  #given?: Node[]
  #controller = createSwipeDeck({
    items: [] as SwipeDeckItem[],
    onSwipe: (detail) => this.dispatchEvent(new CustomEvent('swipe', { detail })),
    onUndo: (detail) => this.dispatchEvent(new CustomEvent('undo', { detail })),
  })
  #unsubscribe?: () => void

  #items: SwipeDeckItem[] = [] as SwipeDeckItem[]
  get items(): SwipeDeckItem[] { return this.#items }
  set items(value: SwipeDeckItem[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let stack!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "swipe-deck")
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "swipe-deck-stack")
    stack = n1
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (item: any) => item.id, (item: any) => {
      const n3 = document.createElement('article')
      n3.setAttribute('data-slot', "swipe-deck-card")
      n3.setAttribute('data-card', "")
      const n4 = document.createElement('span')
      n4.style.display = 'contents'
      const n4render = this.renderCard
      const n4fallback = n4render ? undefined : (() => {
        const n5 = document.createElement('h3')
        n5.setAttribute('data-slot', "swipe-deck-card-title")
        const n6 = document.createTextNode('')
        n5.append(n6)
        const n7 = document.createElement('p')
        n7.setAttribute('data-slot', "swipe-deck-card-subtitle")
        const n8 = document.createTextNode('')
        n7.append(n8)
        n4.append(n5, n7)
        return () => {
          n6.data = String((item.title) ?? '')
          n8.data = String((item.subtitle) ?? '')
        }
      })()
      if (n4render) n4.append(...[n4render(item)].flat())
      n3.append(n4)
      const update = (next: any) => {
        item = next
        attr(n3, 'data-id', item.id)
        n3.style.setProperty('--swipe-deck-card-color', String((item.color) ?? ''))
        n4fallback?.()
      }
      update(item)
      return { node: n3, update }
    })
    n1.append(n2)
    const n9 = document.createComment('if')
    const n9show = toggle(n9, () => {
      const n10 = document.createElement('p')
      n10.setAttribute('data-slot', "swipe-deck-empty")
      const n11 = document.createElement('span')
      n11.style.display = 'contents'
      const n11given = slotted(given, 'empty')
      const n11render = n11given.length ? () => n11given : undefined
      const n11fallback = n11render ? undefined : (() => {
        const n12 = document.createTextNode("That’s every card.")
        n11.append(n12)
        return () => {
        }
      })()
      if (n11render) n11.append(...[n11render()].flat())
      n10.append(n11)
      return { nodes: [n10], update: () => {
      } }
    }, undefined)
    n1.append(n9)
    n0.append(n1)
    const n13 = document.createElement('div')
    n13.setAttribute('data-slot', "swipe-deck-actions")
    const n14 = document.createElement('button')
    n14.setAttribute('type', "button")
    n14.setAttribute('data-slot', "button")
    n14.addEventListener('click', () => controller.fling(-1))
    const n15 = document.createTextNode("Nope")
    n14.append(n15)
    n13.append(n14)
    const n16 = document.createElement('button')
    n16.setAttribute('type', "button")
    n16.setAttribute('data-slot', "button")
    n16.setAttribute('data-variant', "ghost")
    n16.addEventListener('click', () => controller.undo())
    const n17 = document.createTextNode("Undo")
    n16.append(n17)
    n13.append(n16)
    const n18 = document.createElement('button')
    n18.setAttribute('type', "button")
    n18.setAttribute('data-slot', "button")
    n18.setAttribute('data-variant', "solid")
    n18.addEventListener('click', () => controller.fling(1))
    const n19 = document.createTextNode("Like")
    n18.append(n19)
    n13.append(n18)
    n0.append(n13)
    const update = () => {
      state = controller.getState()
      n2list(state.cards)
      n9show(Boolean(state.cards.length === 0))
      n14.toggleAttribute('disabled', Boolean(state.cards.length === 0))
      n16.toggleAttribute('disabled', Boolean(!state.canUndo))
      n18.toggleAttribute('disabled', Boolean(state.cards.length === 0))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    controller.mount(stack)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineSwipeDeck(tag = 'uv-swipe-deck') {
  if (!customElements.get(tag)) customElements.define(tag, SwipeDeckElement)
}
