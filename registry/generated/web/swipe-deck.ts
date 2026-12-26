// Generated from registry/swipe-deck/swipe-deck.spec.mjs: edit the spec, then run `pnpm generate`.
// A stack of cards you throw left or right; the stack behind follows your drag and undo flies a card back in.
// <us-swipe-deck>: set `items` as properties, listen for "swipe", "undo" (the event's detail); children fill slot="empty".
import { createSwipeDeck, type SwipeDeckItem } from '@uispace/core/swipe-deck'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class SwipeDeckElement extends HTMLElement {
  renderCard?: (item: SwipeDeckItem) => Node | string
  #given?: Node[]
  #controller = createSwipeDeck({
    items: [] as SwipeDeckItem[],
    onSwipe: (detail) => this.dispatchEvent(new CustomEvent('swipe', { detail })),
    onUndo: (detail) => this.dispatchEvent(new CustomEvent('undo', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: SwipeDeckItem[] = [] as SwipeDeckItem[]
  get items(): SwipeDeckItem[] { return this.#items }
  set items(value: SwipeDeckItem[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let stack!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "swipe-deck")
    n0.setAttribute('data-us', "")
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "swipe-deck-stack")
    stack = n1
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (item: any) => item.id, (item: any) => {
      const n3 = document.createElement('article')
      n3.setAttribute('data-slot', "swipe-deck-card")
      n3.setAttribute('data-card', "")
      const n4 = document.createComment('if')
      const n4show = toggle(n4, () => {
        const n5 = document.createElement('img')
        n5.setAttribute('data-slot', "swipe-deck-card-image")
        n5.setAttribute('alt', "")
        n5.setAttribute('draggable', "false")
        n5.setAttribute('decoding', "async")
        return { nodes: [n5], update: () => {
          attr(n5, 'src', item.image)
        } }
      }, undefined)
      n3.append(n4)
      const n6 = document.createElement('span')
      n6.style.display = 'contents'
      const n6render = this.renderCard
      const n6fallback = n6render ? undefined : (() => {
        const n7 = document.createElement('h3')
        n7.setAttribute('data-slot', "swipe-deck-card-title")
        const n8 = document.createTextNode('')
        n7.append(n8)
        const n9 = document.createElement('p')
        n9.setAttribute('data-slot', "swipe-deck-card-subtitle")
        const n10 = document.createTextNode('')
        n9.append(n10)
        n6.append(n7, n9)
        return () => {
          n8.data = text(item.title)
          n10.data = text(item.subtitle)
        }
      })()
      let n6last: unknown
      n3.append(n6)
      const update = (next: any) => {
        item = next
        attr(n3, 'data-id', item.id)
        n3.style.setProperty('--swipe-deck-card-color', text(item.color))
        n4show(Boolean(item.image))
        if (n6render && n6last !== (item)) {
          n6last = item
          n6.replaceChildren(...[n6render(item)].flat())
        }
        n6fallback?.()
      }
      update(item)
      return { node: n3, update }
    })
    n1.append(n2)
    const n11 = document.createComment('if')
    const n11show = toggle(n11, () => {
      const n12 = document.createElement('p')
      n12.setAttribute('data-slot', "swipe-deck-empty")
      const n13 = document.createElement('span')
      n13.style.display = 'contents'
      const n13given = slotted(given, 'empty')
      const n13render = n13given.length ? () => n13given : undefined
      if (!n13render) (() => {
        const n14 = document.createTextNode("That’s every card.")
        n13.append(n14)
        return () => {
        }
      })()
      if (n13render) n13.append(...[n13render()].flat())
      n12.append(n13)
      return { nodes: [n12], update: () => {
      } }
    }, undefined)
    n1.append(n11)
    n0.append(n1)
    const n15 = document.createElement('div')
    n15.setAttribute('data-slot', "swipe-deck-actions")
    const n16 = document.createElement('button')
    n16.setAttribute('type', "button")
    n16.setAttribute('data-slot', "button")
    n16.addEventListener('click', () => controller.fling(-1))
    const n17 = document.createTextNode("Nope")
    n16.append(n17)
    n15.append(n16)
    const n18 = document.createElement('button')
    n18.setAttribute('type', "button")
    n18.setAttribute('data-slot', "button")
    n18.setAttribute('data-variant', "ghost")
    n18.addEventListener('click', () => controller.undo())
    const n19 = document.createTextNode("Undo")
    n18.append(n19)
    n15.append(n18)
    const n20 = document.createElement('button')
    n20.setAttribute('type', "button")
    n20.setAttribute('data-slot', "button")
    n20.setAttribute('data-variant', "solid")
    n20.addEventListener('click', () => controller.fling(1))
    const n21 = document.createTextNode("Like")
    n20.append(n21)
    n15.append(n20)
    n0.append(n15)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n2list(state.cards)
      n11show(Boolean(state.cards.length === 0))
      n16.toggleAttribute('disabled', Boolean(state.cards.length === 0))
      n18.toggleAttribute('disabled', Boolean(!state.canUndo))
      n20.toggleAttribute('disabled', Boolean(state.cards.length === 0))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(stack, Symbol.for('uispace'), { name: 'swipe-deck', controller: controller, agent: {'actions':{'fling':'Swipe the top card away: pass 1 for right, -1 for left.','undo':'Bring the last card back.'}} })
    controller.mount(stack)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSwipeDeck(tag = 'us-swipe-deck') {
  if (!customElements.get(tag)) customElements.define(tag, SwipeDeckElement)
}
