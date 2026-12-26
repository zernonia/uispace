// Generated from registry/waterfall-chart/waterfall-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// How a starting figure becomes the final one: each change floats from the running total, rising or falling in turn, connectors carry the level across, and totals stand on the baseline.
// <us-waterfall-chart>: set `data`, `format` as properties, listen for  (the event's detail).
import { createWaterfallChart, type WaterfallStep } from '@uispace/core/waterfall-chart'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class WaterfallChartElement extends HTMLElement {

  #controller = createWaterfallChart({
    data: [] as WaterfallStep[],
    format: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #data: WaterfallStep[] = [] as WaterfallStep[]
  get data(): WaterfallStep[] { return this.#data }
  set data(value: WaterfallStep[]) {
    this.#data = value
    this.#controller.setData(value)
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
    n0.setAttribute('data-slot', "waterfall-chart")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "waterfall-chart-key")
    n1.setAttribute('aria-hidden', "true")
    const n2 = document.createElement('span')
    n2.setAttribute('data-kind', "up")
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('span')
    n4.setAttribute('data-kind', "down")
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    const n6 = document.createElement('span')
    n6.setAttribute('data-kind', "total")
    const n7 = document.createTextNode('')
    n6.append(n7)
    n1.append(n6)
    n0.append(n1)
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "waterfall-chart-plot")
    n8.setAttribute('tabindex', "0")
    n8.setAttribute('role', "application")
    n8.setAttribute('aria-roledescription', "chart")
    const n9 = document.createComment('each')
    const n9list = keyed(n9, (tick: any) => tick.id, (tick: any) => {
      const n10 = document.createElement('span')
      n10.setAttribute('data-slot', "waterfall-chart-tick")
      n10.setAttribute('aria-hidden', "true")
      const n11 = document.createTextNode('')
      n10.append(n11)
      const update = (next: any) => {
        tick = next
        n10.style.setProperty('--y', text(tick.y + '%'))
        n11.data = text(tick.label)
      }
      update(tick)
      return { node: n10, update }
    })
    n8.append(n9)
    const n12 = document.createElement('div')
    n12.setAttribute('data-slot', "waterfall-chart-steps")
    n12.setAttribute('aria-hidden', "true")
    const n13 = document.createComment('each')
    const n13list = keyed(n13, (s: any) => s.id, (s: any) => {
      const n14 = document.createElement('div')
      n14.setAttribute('data-slot', "waterfall-chart-step")
      const n15 = document.createElement('span')
      n15.setAttribute('data-slot', "waterfall-chart-bar")
      const n16 = document.createElement('b')
      const n17 = document.createTextNode('')
      n16.append(n17)
      n15.append(n16)
      n14.append(n15)
      const n18 = document.createComment('if')
      const n18show = toggle(n18, () => {
        const n19 = document.createElement('i')
        n19.setAttribute('data-slot', "waterfall-chart-link")
        return { nodes: [n19], update: () => {
          n19.style.setProperty('--y', text(s.link))
        } }
      }, undefined)
      n14.append(n18)
      const n20 = document.createElement('span')
      n20.setAttribute('data-slot', "waterfall-chart-label")
      const n21 = document.createTextNode('')
      n20.append(n21)
      n14.append(n20)
      const update = (next: any) => {
        s = next
        attr(n14, 'data-kind', s.kind)
        attr(n14, 'data-active', s.active ? '' : undefined)
        attr(n14, 'data-dim', s.dim ? '' : undefined)
        n14.style.setProperty('--i', text(s.index))
        n15.style.setProperty('--top', text(s.top))
        n15.style.setProperty('--h', text(s.h))
        n17.data = text(s.value)
        n18show(Boolean(s.link))
        n21.data = text(s.label)
      }
      update(s)
      return { node: n14, update }
    })
    n12.append(n13)
    n8.append(n12)
    const n22 = document.createComment('if')
    const n22show = toggle(n22, () => {
      const n23 = document.createElement('div')
      n23.setAttribute('data-slot', "waterfall-chart-tip")
      n23.setAttribute('aria-hidden', "true")
      const n24 = document.createElement('small')
      const n25 = document.createTextNode('')
      n24.append(n25)
      n23.append(n24)
      const n26 = document.createElement('b')
      const n27 = document.createTextNode('')
      n26.append(n27)
      n23.append(n26)
      const n28 = document.createElement('span')
      const n29 = document.createTextNode('')
      n28.append(n29)
      n23.append(n28)
      return { nodes: [n23], update: () => {
        attr(n23, 'data-side', state.tip?.side ?? 'right')
        attr(n23, 'data-kind', state.tip?.kind ?? '')
        n23.style.setProperty('--x', text((state.tip?.x ?? 0) + '%'))
        n25.data = text(state.tip?.label ?? '')
        n27.data = text(state.tip?.change ?? '')
        n29.data = text('Running total ' + (state.tip?.total ?? ''))
      } }
    }, undefined)
    n8.append(n22)
    n0.append(n8)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n3.data = text('Increase')
      n5.data = text('Decrease')
      n7.data = text('Total')
      attr(n8, 'aria-label', state.summary)
      attr(n8, 'data-shown', state.shown ? '' : undefined)
      n8.style.setProperty('--zero', text(state.zero))
      n9list(state.ticks)
      n13list(state.steps)
      n22show(Boolean(state.tip))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'waterfall-chart', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineWaterfallChart(tag = 'us-waterfall-chart') {
  if (!customElements.get(tag)) customElements.define(tag, WaterfallChartElement)
}
