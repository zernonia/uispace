// Generated from registry/music-discover/music-discover.spec.mjs: edit the spec, then run `pnpm generate`.
// Discover music: swipe albums right to keep them, left to skip; kept ones pile up in a list you can pin.
// <us-music-discover>: set `heading`, `subheading`, `albums` as properties, listen for "keep" (the event's detail).
import { createMusicDiscover, type SwipeDeckItem } from '@uispace/core/blocks/music-discover'
import { attr, text, toggle } from '@uispace/web/render'
import { defineSwipeDeck } from './swipe-deck'
import { definePinList } from './pin-list'

export class MusicDiscoverElement extends HTMLElement {

  #controller = createMusicDiscover({
    heading: undefined,
    subheading: undefined,
    albums: [] as SwipeDeckItem[],
    onKeep: (detail) => this.dispatchEvent(new CustomEvent('keep', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #albums: SwipeDeckItem[] = [] as SwipeDeckItem[]
  get albums(): SwipeDeckItem[] { return this.#albums }
  set albums(value: SwipeDeckItem[]) {
    this.#albums = value
    this.#controller.setAlbums(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineSwipeDeck()
    definePinList()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "music-discover")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('header')
      n2.setAttribute('data-slot', "block-head")
      const n3 = document.createElement('h2')
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createElement('p')
      const n6 = document.createTextNode('')
      n5.append(n6)
      n2.append(n5)
      return { nodes: [n2], update: () => {
        n4.data = text(state.heading)
        n6.data = text(state.subheading)
      } }
    }, undefined)
    n0.append(n1)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "music-discover-grid")
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "music-discover-deck")
    const n9 = document.createElement('us-swipe-deck') as any
    n9.addEventListener('swipe', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.swipe($event.item, $event.dir) })
    n8.append(n9)
    const n10 = document.createElement('p')
    n10.setAttribute('data-slot', "block-note")
    n10.setAttribute('aria-live', "polite")
    const n11 = document.createTextNode('')
    n10.append(n11)
    n8.append(n10)
    n7.append(n8)
    const n12 = document.createElement('article')
    n12.setAttribute('data-slot', "block-panel")
    n12.setAttribute('data-panel', "kept")
    const n13 = document.createElement('header')
    n13.setAttribute('data-slot', "block-panel-head")
    const n14 = document.createElement('h3')
    const n15 = document.createTextNode("Kept")
    n14.append(n15)
    n13.append(n14)
    n12.append(n13)
    const n16 = document.createComment('if')
    const n16show = toggle(n16, () => {
      const n17 = document.createElement('p')
      n17.setAttribute('data-slot', "block-note")
      const n18 = document.createTextNode("Swipe right on something you like.")
      n17.append(n18)
      return { nodes: [n17], update: () => {
      } }
    }, () => {
      const n19 = document.createElement('us-pin-list') as any
      return { nodes: [n19], update: () => {
        if (n19.items !== (state.kept)) n19.items = state.kept
      } }
    })
    n12.append(n16)
    n7.append(n12)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n9.items !== (state.albums)) n9.items = state.albums
      n11.data = text(state.tally)
      n16show(Boolean(state.empty))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'music-discover', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineMusicDiscover(tag = 'us-music-discover') {
  if (!customElements.get(tag)) customElements.define(tag, MusicDiscoverElement)
}
