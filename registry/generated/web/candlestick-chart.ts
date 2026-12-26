// Generated from registry/candlestick-chart/candlestick-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Open, high, low and close per period with volume underneath: candles grow out of their opening price in turn, and a crosshair tags the close on the axis with all four prices and the change.
// <us-candlestick-chart>: set `data`, `format` as properties, listen for  (the event's detail).
import { createCandlestickChart, type Candle } from '@uispace/core/candlestick-chart'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class CandlestickChartElement extends HTMLElement {

  #controller = createCandlestickChart({
    data: [] as Candle[],
    format: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #data: Candle[] = [] as Candle[]
  get data(): Candle[] { return this.#data }
  set data(value: Candle[]) {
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
    n0.setAttribute('data-slot', "candlestick-chart")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "candlestick-chart-plot")
    n1.setAttribute('tabindex', "0")
    n1.setAttribute('role', "application")
    n1.setAttribute('aria-roledescription', "chart")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (tick: any) => tick.id, (tick: any) => {
      const n3 = document.createElement('span')
      n3.setAttribute('data-slot', "candlestick-chart-tick")
      n3.setAttribute('aria-hidden', "true")
      const n4 = document.createTextNode('')
      n3.append(n4)
      const update = (next: any) => {
        tick = next
        n3.style.setProperty('--y', text(tick.y + '%'))
        n4.data = text(tick.label)
      }
      update(tick)
      return { node: n3, update }
    })
    n1.append(n2)
    const n5 = document.createElement('div')
    n5.setAttribute('data-slot', "candlestick-chart-candles")
    n5.setAttribute('aria-hidden', "true")
    const n6 = document.createComment('each')
    const n6list = keyed(n6, (c: any) => c.id, (c: any) => {
      const n7 = document.createElement('div')
      n7.setAttribute('data-slot', "candlestick-chart-candle")
      const n8 = document.createComment('if')
      const n8show = toggle(n8, () => {
        const n9 = document.createElement('span')
        n9.setAttribute('data-slot', "candlestick-chart-volume")
        return { nodes: [n9], update: () => {
          n9.style.setProperty('--v', text(c.vol))
        } }
      }, undefined)
      n7.append(n8)
      const n10 = document.createElement('span')
      n10.setAttribute('data-slot', "candlestick-chart-wick")
      n7.append(n10)
      const n11 = document.createElement('span')
      n11.setAttribute('data-slot', "candlestick-chart-body")
      n7.append(n11)
      const n12 = document.createElement('span')
      n12.setAttribute('data-slot', "candlestick-chart-label")
      const n13 = document.createTextNode('')
      n12.append(n13)
      n7.append(n12)
      const update = (next: any) => {
        c = next
        attr(n7, 'data-up', c.up ? '' : undefined)
        attr(n7, 'data-active', c.active ? '' : undefined)
        attr(n7, 'data-dim', c.dim ? '' : undefined)
        n7.style.setProperty('--i', text(c.index))
        n8show(Boolean(c.vol))
        n10.style.setProperty('--top', text(c.wickTop))
        n10.style.setProperty('--h', text(c.wickH))
        n11.style.setProperty('--top', text(c.top))
        n11.style.setProperty('--h', text(c.h))
        attr(n12, 'data-minor', c.minor ? '' : undefined)
        n13.data = text(c.label)
      }
      update(c)
      return { node: n7, update }
    })
    n5.append(n6)
    n1.append(n5)
    const n14 = document.createComment('if')
    const n14show = toggle(n14, () => {
      const n15 = document.createElement('div')
      n15.setAttribute('data-slot', "candlestick-chart-cross")
      n15.setAttribute('aria-hidden', "true")
      const n16 = document.createElement('span')
      n16.setAttribute('data-slot', "candlestick-chart-price")
      const n17 = document.createTextNode('')
      n16.append(n17)
      n15.append(n16)
      const n18 = document.createElement('div')
      n18.setAttribute('data-slot', "candlestick-chart-tip")
      const n19 = document.createElement('small')
      const n20 = document.createTextNode('')
      n19.append(n20)
      n18.append(n19)
      const n21 = document.createComment('each')
      const n21list = keyed(n21, (r: any) => r.id, (r: any) => {
        const n22 = document.createElement('p')
        n22.setAttribute('data-slot', "candlestick-chart-tip-row")
        const n23 = document.createElement('span')
        const n24 = document.createTextNode('')
        n23.append(n24)
        n22.append(n23)
        const n25 = document.createElement('b')
        const n26 = document.createTextNode('')
        n25.append(n26)
        n22.append(n25)
        const update = (next: any) => {
          r = next
          n24.data = text(r.label)
          n26.data = text(r.value)
        }
        update(r)
        return { node: n22, update }
      })
      n18.append(n21)
      const n27 = document.createElement('em')
      const n28 = document.createTextNode('')
      n27.append(n28)
      n18.append(n27)
      const n29 = document.createComment('if')
      const n29show = toggle(n29, () => {
        const n30 = document.createElement('span')
        n30.setAttribute('data-slot', "candlestick-chart-tip-volume")
        const n31 = document.createTextNode('')
        n30.append(n31)
        return { nodes: [n30], update: () => {
          n31.data = text('Volume ' + (state.tip?.volume ?? ''))
        } }
      }, undefined)
      n18.append(n29)
      n15.append(n18)
      return { nodes: [n15], update: () => {
        attr(n15, 'data-side', state.tip?.side ?? 'right')
        attr(n15, 'data-up', state.tip?.up ? '' : undefined)
        n15.style.setProperty('--x', text((state.tip?.x ?? 0) + '%'))
        n15.style.setProperty('--y', text((state.tip?.y ?? 0) + '%'))
        n17.data = text(state.tip?.price ?? '')
        n20.data = text(state.tip?.label ?? '')
        n21list((state.tip?.rows ?? []))
        n28.data = text(state.tip?.change ?? '')
        n29show(Boolean(state.tip?.volume))
      } }
    }, undefined)
    n1.append(n14)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'aria-label', state.summary)
      n2list(state.ticks)
      n6list(state.candles)
      n14show(Boolean(state.tip))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'candlestick-chart', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineCandlestickChart(tag = 'us-candlestick-chart') {
  if (!customElements.get(tag)) customElements.define(tag, CandlestickChartElement)
}
