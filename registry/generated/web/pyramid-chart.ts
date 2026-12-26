// Generated from registry/pyramid-chart/pyramid-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Two sides compared row by row on one scale, like a population pyramid: bars grow out from a centre column of labels, the row under the pointer lights with both values and the gap, and a side heading toggles it.
// <us-pyramid-chart>: set `data`, `left`, `right`, `format` as properties, listen for  (the event's detail).
import { createPyramidChart, type PyramidRow } from '@uispace/core/pyramid-chart'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class PyramidChartElement extends HTMLElement {

  #controller = createPyramidChart({
    data: [] as PyramidRow[],
    left: undefined,
    right: undefined,
    format: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #data: PyramidRow[] = [] as PyramidRow[]
  get data(): PyramidRow[] { return this.#data }
  set data(value: PyramidRow[]) {
    this.#data = value
    this.#controller.setData(value)
  }

  #left?: string
  get left(): string | undefined { return this.#left }
  set left(value: string | undefined) {
    this.#left = value
    this.#controller.setLeft(value)
  }

  #right?: string
  get right(): string | undefined { return this.#right }
  set right(value: string | undefined) {
    this.#right = value
    this.#controller.setRight(value)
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
    n0.setAttribute('data-slot', "pyramid-chart")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "pyramid-chart-sides")
    n1.setAttribute('role', "group")
    n1.setAttribute('aria-label', "Sides")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (s: any) => s.id, (s: any) => {
      const n3 = document.createElement('button')
      n3.setAttribute('type', "button")
      n3.setAttribute('data-slot', "pyramid-chart-side")
      n3.addEventListener('click', () => controller.toggle(s.id))
      const n4 = document.createElement('i')
      n4.setAttribute('aria-hidden', "true")
      n3.append(n4)
      const n5 = document.createElement('span')
      const n6 = document.createTextNode('')
      n5.append(n6)
      n3.append(n5)
      const n7 = document.createElement('b')
      const n8 = document.createTextNode('')
      n7.append(n8)
      n3.append(n7)
      const update = (next: any) => {
        s = next
        attr(n3, 'data-side', s.id)
        attr(n3, 'aria-pressed', s.on ? 'true' : 'false')
        n3.style.setProperty('--c', text(s.color))
        n6.data = text(s.label)
        n8.data = text(s.total)
      }
      update(s)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const n9 = document.createElement('div')
    n9.setAttribute('data-slot', "pyramid-chart-plot")
    n9.setAttribute('tabindex', "0")
    n9.setAttribute('role', "application")
    n9.setAttribute('aria-roledescription', "chart")
    const n10 = document.createComment('each')
    const n10list = keyed(n10, (r: any) => r.id, (r: any) => {
      const n11 = document.createElement('div')
      n11.setAttribute('data-slot', "pyramid-chart-row")
      const n12 = document.createElement('div')
      n12.setAttribute('data-slot', "pyramid-chart-half")
      n12.setAttribute('data-side', "left")
      const n13 = document.createElement('span')
      n13.setAttribute('data-slot', "pyramid-chart-bar")
      const n14 = document.createElement('b')
      const n15 = document.createTextNode('')
      n14.append(n15)
      n13.append(n14)
      n12.append(n13)
      n11.append(n12)
      const n16 = document.createElement('span')
      n16.setAttribute('data-slot', "pyramid-chart-label")
      const n17 = document.createTextNode('')
      n16.append(n17)
      n11.append(n16)
      const n18 = document.createElement('div')
      n18.setAttribute('data-slot', "pyramid-chart-half")
      n18.setAttribute('data-side', "right")
      const n19 = document.createElement('span')
      n19.setAttribute('data-slot', "pyramid-chart-bar")
      const n20 = document.createElement('b')
      const n21 = document.createTextNode('')
      n20.append(n21)
      n19.append(n20)
      n18.append(n19)
      n11.append(n18)
      const update = (next: any) => {
        r = next
        attr(n11, 'data-active', r.active ? '' : undefined)
        attr(n11, 'data-dim', r.dim ? '' : undefined)
        n11.style.setProperty('--i', text(r.index))
        n13.style.setProperty('--w', text(r.left))
        n15.data = text(r.leftValue)
        n17.data = text(r.label)
        n19.style.setProperty('--w', text(r.right))
        n21.data = text(r.rightValue)
      }
      update(r)
      return { node: n11, update }
    })
    n9.append(n10)
    const n22 = document.createComment('if')
    const n22show = toggle(n22, () => {
      const n23 = document.createElement('div')
      n23.setAttribute('data-slot', "pyramid-chart-tip")
      n23.setAttribute('aria-hidden', "true")
      const n24 = document.createElement('small')
      const n25 = document.createTextNode('')
      n24.append(n25)
      n23.append(n24)
      const n26 = document.createComment('each')
      const n26list = keyed(n26, (t: any) => t.id, (t: any) => {
        const n27 = document.createElement('p')
        n27.setAttribute('data-slot', "pyramid-chart-tip-row")
        const n28 = document.createElement('i')
        n27.append(n28)
        const n29 = document.createElement('span')
        const n30 = document.createTextNode('')
        n29.append(n30)
        n27.append(n29)
        const n31 = document.createElement('b')
        const n32 = document.createTextNode('')
        n31.append(n32)
        n27.append(n31)
        const update = (next: any) => {
          t = next
          n27.style.setProperty('--c', text(t.color))
          n30.data = text(t.label)
          n32.data = text(t.value)
        }
        update(t)
        return { node: n27, update }
      })
      n23.append(n26)
      const n33 = document.createElement('em')
      const n34 = document.createTextNode('')
      n33.append(n34)
      n23.append(n33)
      return { nodes: [n23], update: () => {
        n23.style.setProperty('--y', text((state.tip?.y ?? 0) + '%'))
        n25.data = text(state.tip?.label ?? '')
        n26list((state.tip?.rows ?? []))
        n34.data = text(state.tip?.diff ?? '')
      } }
    }, undefined)
    n9.append(n22)
    n0.append(n9)
    const n35 = document.createElement('div')
    n35.setAttribute('data-slot', "pyramid-chart-axis")
    n35.setAttribute('aria-hidden', "true")
    const n36 = document.createElement('div')
    n36.setAttribute('data-side', "left")
    const n37 = document.createComment('each')
    const n37list = keyed(n37, (t: any) => t.id, (t: any) => {
      const n38 = document.createElement('span')
      const n39 = document.createTextNode('')
      n38.append(n39)
      const update = (next: any) => {
        t = next
        n38.style.setProperty('--at', text(t.at))
        n39.data = text(t.label)
      }
      update(t)
      return { node: n38, update }
    })
    n36.append(n37)
    n35.append(n36)
    const n40 = document.createElement('div')
    n40.setAttribute('data-side', "right")
    const n41 = document.createComment('each')
    const n41list = keyed(n41, (t: any) => t.id, (t: any) => {
      const n42 = document.createElement('span')
      const n43 = document.createTextNode('')
      n42.append(n43)
      const update = (next: any) => {
        t = next
        n42.style.setProperty('--at', text(t.at))
        n43.data = text(t.label)
      }
      update(t)
      return { node: n42, update }
    })
    n40.append(n41)
    n35.append(n40)
    n0.append(n35)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n2list(state.sides)
      attr(n9, 'aria-label', state.summary)
      n10list(state.rows)
      n22show(Boolean(state.tip))
      n37list(state.ticks)
      n41list(state.ticks)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'pyramid-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one side: pass \'left\' or \'right\'. One always stays.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function definePyramidChart(tag = 'us-pyramid-chart') {
  if (!customElements.get(tag)) customElements.define(tag, PyramidChartElement)
}
