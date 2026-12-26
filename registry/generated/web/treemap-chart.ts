// Generated from registry/treemap-chart/treemap-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Rectangles sized by value in a squarified layout: a tile with children opens into them as the tiles fly to their new places, a breadcrumb leads back up, and the tile under the pointer shows its share.
// <us-treemap-chart>: set `data`, `label`, `format` as properties, listen for  (the event's detail).
import { createTreemapChart, type TreemapNode } from '@uispace/core/treemap-chart'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class TreemapChartElement extends HTMLElement {

  #controller = createTreemapChart({
    data: [] as TreemapNode[],
    label: undefined,
    format: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #data: TreemapNode[] = [] as TreemapNode[]
  get data(): TreemapNode[] { return this.#data }
  set data(value: TreemapNode[]) {
    this.#data = value
    this.#controller.setData(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
  }

  #format?: Intl.NumberFormatOptions
  get format(): Intl.NumberFormatOptions | undefined { return this.#format }
  set format(value: Intl.NumberFormatOptions | undefined) {
    this.#format = value
    this.#controller.setFormat(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('figure')
    n0.setAttribute('data-slot', "treemap-chart")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('nav')
    n1.setAttribute('data-slot', "treemap-chart-crumbs")
    n1.setAttribute('aria-label', "Level")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (c: any) => c.id, (c: any) => {
      const n3 = document.createElement('button')
      n3.setAttribute('type', "button")
      n3.setAttribute('data-slot', "treemap-chart-crumb")
      n3.addEventListener('click', () => controller.up(c.depth))
      const n4 = document.createTextNode('')
      n3.append(n4)
      const update = (next: any) => {
        c = next
        attr(n3, 'aria-current', c.last ? 'true' : undefined)
        n3.toggleAttribute('disabled', Boolean(c.last))
        n4.data = text(c.label)
      }
      update(c)
      return { node: n3, update }
    })
    n1.append(n2)
    const n5 = document.createElement('span')
    n5.setAttribute('data-slot', "treemap-chart-total")
    const n6 = document.createTextNode('')
    n5.append(n6)
    n1.append(n5)
    n0.append(n1)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "treemap-chart-plot")
    n7.setAttribute('tabindex', "0")
    n7.setAttribute('role', "group")
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "treemap-chart-tiles")
    const n9 = document.createComment('each')
    const n9list = keyed(n9, (t: any) => t.id, (t: any) => {
      const n10 = document.createElement('button')
      n10.setAttribute('type', "button")
      n10.setAttribute('tabindex', "-1")
      n10.setAttribute('data-slot', "treemap-chart-tile")
      n10.addEventListener('click', () => controller.open(t.index))
      const n11 = document.createElement('b')
      n11.setAttribute('aria-hidden', "true")
      const n12 = document.createTextNode('')
      n11.append(n12)
      n10.append(n11)
      const n13 = document.createElement('span')
      n13.setAttribute('data-slot', "treemap-chart-value")
      n13.setAttribute('aria-hidden', "true")
      const n14 = document.createTextNode('')
      n13.append(n14)
      n10.append(n13)
      const n15 = document.createComment('if')
      const n15show = toggle(n15, () => {
        const n16 = document.createElement('span')
        n16.setAttribute('data-slot', "treemap-chart-count")
        n16.setAttribute('aria-hidden', "true")
        const n17 = document.createTextNode('')
        n16.append(n17)
        return { nodes: [n16], update: () => {
          n17.data = text(t.count)
        } }
      }, undefined)
      n10.append(n15)
      const n18 = document.createElement('span')
      n18.setAttribute('data-slot', "sr-only")
      const n19 = document.createTextNode('')
      n18.append(n19)
      n10.append(n18)
      const update = (next: any) => {
        t = next
        attr(n10, 'data-size', t.size)
        attr(n10, 'data-open', t.open ? '' : undefined)
        attr(n10, 'data-active', t.active ? '' : undefined)
        attr(n10, 'data-dim', t.dim ? '' : undefined)
        n10.style.setProperty('--x', text(t.x))
        n10.style.setProperty('--y', text(t.y))
        n10.style.setProperty('--w', text(t.w))
        n10.style.setProperty('--h', text(t.h))
        n10.style.setProperty('--c', text(t.color))
        n10.style.setProperty('--i', text(t.index))
        n12.data = text(t.label)
        n14.data = text(t.value)
        n15show(Boolean(t.count))
        n19.data = text(t.aria)
      }
      update(t)
      return { node: n10, update }
    })
    n8.append(n9)
    n7.append(n8)
    const n20 = document.createComment('if')
    const n20show = toggle(n20, () => {
      const n21 = document.createElement('div')
      n21.setAttribute('data-slot', "treemap-chart-tip")
      n21.setAttribute('aria-hidden', "true")
      const n22 = document.createElement('small')
      const n23 = document.createTextNode('')
      n22.append(n23)
      n21.append(n22)
      const n24 = document.createElement('b')
      const n25 = document.createTextNode('')
      n24.append(n25)
      n21.append(n24)
      const n26 = document.createElement('span')
      const n27 = document.createTextNode('')
      n26.append(n27)
      n21.append(n26)
      return { nodes: [n21], update: () => {
        n21.style.setProperty('--x', text(state.tip?.x ?? '0%'))
        n21.style.setProperty('--y', text(state.tip?.y ?? '0%'))
        n23.data = text(state.tip?.label ?? '')
        n25.data = text(state.tip?.value ?? '')
        n27.data = text((state.tip?.share ?? '') + ' of this level')
      } }
    }, undefined)
    n7.append(n20)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-shown', state.shown ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n2list(state.crumbs)
      n6.data = text(state.total)
      attr(n7, 'aria-label', state.summary)
      attr(n7, 'data-depth', state.depth)
      n9list(state.tiles)
      n20show(Boolean(state.tip))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'treemap-chart', controller: controller, agent: {'actions':{'open':'Open a tile that has children by its index.','up':'Go back up to a depth; 0 is the root.','highlight':'Light one tile by its index; -1 clears it.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineTreemapChart(tag = 'us-treemap-chart') {
  if (!customElements.get(tag)) customElements.define(tag, TreemapChartElement)
}
