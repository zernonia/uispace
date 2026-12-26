// Generated from registry/grid-layout/grid-layout.spec.mjs: edit the spec, then run `pnpm generate`.
// Draggable, resizable tiles on a column grid after react-grid-layout: a placeholder shows where a tile lands, others move aside and float up, and the tile springs into place.
// <us-grid-layout>: set `items`, `cols`, `rowHeight`, `gap` as properties, listen for "layoutchange" (the event's detail).
import { createGridLayout, type GridItem } from '@uispace/core/grid-layout'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class GridLayoutElement extends HTMLElement {

  #controller = createGridLayout({
    items: [] as GridItem[],
    cols: undefined,
    rowHeight: undefined,
    gap: undefined,
    onLayoutChange: (detail) => this.dispatchEvent(new CustomEvent('layoutchange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: GridItem[] = [] as GridItem[]
  get items(): GridItem[] { return this.#items }
  set items(value: GridItem[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #cols?: number
  get cols(): number | undefined { return this.#cols }
  set cols(value: number | undefined) {
    this.#cols = value
    this.#controller.setCols(value)
  }

  #rowHeight?: number
  get rowHeight(): number | undefined { return this.#rowHeight }
  set rowHeight(value: number | undefined) {
    this.#rowHeight = value
    this.#controller.setRowHeight(value)
  }

  #gap?: number
  get gap(): number | undefined { return this.#gap }
  set gap(value: number | undefined) {
    this.#gap = value
    this.#controller.setGap(value)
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
    n0.setAttribute('data-slot', "grid-layout")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "grid-layout-board")
    const n2 = document.createComment('if')
    const n2show = toggle(n2, () => {
      const n3 = document.createElement('div')
      n3.setAttribute('data-slot', "grid-layout-placeholder")
      n3.setAttribute('aria-hidden', "true")
      return { nodes: [n3], update: () => {
        n3.style.setProperty('--x', text(state.placeholder?.x ?? '0'))
        n3.style.setProperty('--y', text(state.placeholder?.y ?? '0'))
        n3.style.setProperty('--w', text(state.placeholder?.w ?? '1'))
        n3.style.setProperty('--h', text(state.placeholder?.h ?? '1'))
      } }
    }, undefined)
    n1.append(n2)
    const n4 = document.createComment('each')
    const n4list = keyed(n4, (t: any) => t.id, (t: any) => {
      const n5 = document.createElement('article')
      n5.setAttribute('data-slot', "grid-layout-item")
      n5.setAttribute('tabindex', "0")
      n5.setAttribute('aria-roledescription', "movable tile")
      const n6 = document.createElement('header')
      n6.setAttribute('data-slot', "grid-layout-handle")
      const n7 = document.createElement('span')
      n7.setAttribute('data-slot', "grid-layout-grip")
      n7.setAttribute('aria-hidden', "true")
      n6.append(n7)
      const n8 = document.createElement('b')
      const n9 = document.createTextNode('')
      n8.append(n9)
      n6.append(n8)
      n5.append(n6)
      const n10 = document.createComment('if')
      const n10show = toggle(n10, () => {
        const n11 = document.createElement('strong')
        n11.setAttribute('data-slot', "grid-layout-value")
        const n12 = document.createTextNode('')
        n11.append(n12)
        return { nodes: [n11], update: () => {
          n12.data = text(t.value)
        } }
      }, undefined)
      n5.append(n10)
      const n13 = document.createComment('if')
      const n13show = toggle(n13, () => {
        const n14 = document.createElement('p')
        n14.setAttribute('data-slot', "grid-layout-description")
        const n15 = document.createTextNode('')
        n14.append(n15)
        return { nodes: [n14], update: () => {
          n15.data = text(t.description)
        } }
      }, undefined)
      n5.append(n13)
      const n16 = document.createComment('if')
      const n16show = toggle(n16, () => {
        const n17 = document.createElement('span')
        n17.setAttribute('data-slot', "grid-layout-resize")
        n17.setAttribute('aria-hidden', "true")
        return { nodes: [n17], update: () => {
        } }
      }, undefined)
      n5.append(n16)
      const update = (next: any) => {
        t = next
        attr(n5, 'data-id', t.id)
        attr(n5, 'aria-label', t.aria)
        attr(n5, 'data-moving', t.moving ? '' : undefined)
        attr(n5, 'data-mode', t.mode || undefined)
        attr(n5, 'data-settling', t.settling ? '' : undefined)
        attr(n5, 'data-static', t.locked ? '' : undefined)
        n5.style.setProperty('--x', text(t.x))
        n5.style.setProperty('--y', text(t.y))
        n5.style.setProperty('--w', text(t.w))
        n5.style.setProperty('--h', text(t.h))
        n5.style.setProperty('--dx', text(t.dx))
        n5.style.setProperty('--dy', text(t.dy))
        n5.style.setProperty('--pw', text(t.pw))
        n5.style.setProperty('--ph', text(t.ph))
        n5.style.setProperty('--c', text(t.color))
        n5.style.setProperty('--i', text(t.index))
        n9.data = text(t.title)
        n10show(Boolean(t.value))
        n13show(Boolean(t.description))
        n16show(Boolean(!t.locked))
      }
      update(t)
      return { node: n5, update }
    })
    n1.append(n4)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-dragging', state.dragging || undefined)
      attr(n0, 'class', (this.className || undefined))
      n1.style.setProperty('--cols', text(state.cols))
      n1.style.setProperty('--col', text(state.col))
      n1.style.setProperty('--row', text(state.row))
      n1.style.setProperty('--gap', text(state.gap))
      n1.style.setProperty('--height', text(state.height))
      n2show(Boolean(state.placeholder))
      n4list(state.tiles)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'grid-layout', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineGridLayout(tag = 'us-grid-layout') {
  if (!customElements.get(tag)) customElements.define(tag, GridLayoutElement)
}
