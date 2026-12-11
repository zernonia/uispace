// Generated from registry/treemap-chart/treemap-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Rectangles sized by value in a squarified layout: a tile with children opens into them as the tiles fly to their new places, a breadcrumb leads back up, and the tile under the pointer shows its share.
// <uv-treemap-chart>: set `data`, `label`, `format` as properties, listen for  (the event's detail).
import { createTreemapChart, type TreemapNode } from '@uiverse/core/treemap-chart'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class TreemapChartElement extends HTMLElement {

  #given?: Node[]
  #controller = createTreemapChart({
    data: [] as TreemapNode[],
    label: undefined,
    format: undefined,
  })
  #unsubscribe?: () => void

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
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('figure')
    n0.setAttribute('data-slot', "treemap-chart")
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
    n7.setAttribute('role', "img")
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (t: any) => t.id, (t: any) => {
      const n9 = document.createElement('button')
      n9.setAttribute('type', "button")
      n9.setAttribute('tabindex', "-1")
      n9.setAttribute('data-slot', "treemap-chart-tile")
      n9.addEventListener('click', () => controller.open(t.index))
      const n10 = document.createElement('b')
      const n11 = document.createTextNode('')
      n10.append(n11)
      n9.append(n10)
      const n12 = document.createElement('span')
      n12.setAttribute('data-slot', "treemap-chart-value")
      const n13 = document.createTextNode('')
      n12.append(n13)
      n9.append(n12)
      const n14 = document.createComment('if')
      const n14show = toggle(n14, () => {
        const n15 = document.createElement('span')
        n15.setAttribute('data-slot', "treemap-chart-count")
        const n16 = document.createTextNode('')
        n15.append(n16)
        return { nodes: [n15], update: () => {
          n16.data = text(t.count)
        } }
      }, undefined)
      n9.append(n14)
      const update = (next: any) => {
        t = next
        attr(n9, 'aria-label', t.aria)
        attr(n9, 'data-size', t.size)
        attr(n9, 'data-open', t.open ? '' : undefined)
        attr(n9, 'data-active', t.active ? '' : undefined)
        attr(n9, 'data-dim', t.dim ? '' : undefined)
        n9.style.setProperty('--x', text(t.x))
        n9.style.setProperty('--y', text(t.y))
        n9.style.setProperty('--w', text(t.w))
        n9.style.setProperty('--h', text(t.h))
        n9.style.setProperty('--c', text(t.color))
        n9.style.setProperty('--i', text(t.index))
        n11.data = text(t.label)
        n13.data = text(t.value)
        n14show(Boolean(t.count))
      }
      update(t)
      return { node: n9, update }
    })
    n7.append(n8)
    const n17 = document.createComment('if')
    const n17show = toggle(n17, () => {
      const n18 = document.createElement('div')
      n18.setAttribute('data-slot', "treemap-chart-tip")
      n18.setAttribute('aria-hidden', "true")
      const n19 = document.createElement('small')
      const n20 = document.createTextNode('')
      n19.append(n20)
      n18.append(n19)
      const n21 = document.createElement('b')
      const n22 = document.createTextNode('')
      n21.append(n22)
      n18.append(n21)
      const n23 = document.createElement('span')
      const n24 = document.createTextNode('')
      n23.append(n24)
      n18.append(n23)
      return { nodes: [n18], update: () => {
        n18.style.setProperty('--x', text(state.tip?.x ?? '0%'))
        n18.style.setProperty('--y', text(state.tip?.y ?? '0%'))
        n20.data = text(state.tip?.label ?? '')
        n22.data = text(state.tip?.value ?? '')
        n24.data = text((state.tip?.share ?? '') + ' of this level')
      } }
    }, undefined)
    n7.append(n17)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-shown', state.shown ? '' : undefined)
      n2list(state.crumbs)
      n6.data = text(state.total)
      attr(n7, 'aria-label', state.summary)
      attr(n7, 'data-depth', state.depth)
      n8list(state.tiles)
      n17show(Boolean(state.tip))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineTreemapChart(tag = 'uv-treemap-chart') {
  if (!customElements.get(tag)) customElements.define(tag, TreemapChartElement)
}
