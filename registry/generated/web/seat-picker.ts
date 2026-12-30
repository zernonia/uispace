// Generated from registry/seat-picker/seat-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// Pick seats in a room drawn from a few lines of text. Prices show as you point, one press finds the best seats left side by side, and the total rolls along.
// <us-seat-picker>: set `heading`, `subheading`, `rows`, `kinds`, `taken`, `picked`, `max`, `curve`, `currency`, `stage`, `bestLabel`, `emptyLabel`, `takenLabel`, `totalLabel`, `cta` as properties, listen for "change", "book" (the event's detail).
import { createSeatPicker, type SeatRow, type SeatKind } from '@uispace/core/blocks/seat-picker'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineNumberTicker } from './number-ticker'

export class SeatPickerElement extends HTMLElement {

  #controller = createSeatPicker({
    heading: undefined,
    subheading: undefined,
    rows: [] as SeatRow[],
    kinds: [] as SeatKind[],
    taken: undefined,
    picked: undefined,
    max: undefined,
    curve: undefined,
    currency: undefined,
    stage: undefined,
    bestLabel: undefined,
    emptyLabel: undefined,
    takenLabel: undefined,
    totalLabel: undefined,
    cta: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
    onBook: (detail) => this.dispatchEvent(new CustomEvent('book', { detail })),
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

  #rows: SeatRow[] = [] as SeatRow[]
  get rows(): SeatRow[] { return this.#rows }
  set rows(value: SeatRow[]) {
    this.#rows = value
    this.#controller.setRows(value)
  }

  #kinds: SeatKind[] = [] as SeatKind[]
  get kinds(): SeatKind[] { return this.#kinds }
  set kinds(value: SeatKind[]) {
    this.#kinds = value
    this.#controller.setKinds(value)
  }

  #taken?: string[]
  get taken(): string[] | undefined { return this.#taken }
  set taken(value: string[] | undefined) {
    this.#taken = value
    this.#controller.setTaken(value)
  }

  #picked?: string[]
  get picked(): string[] | undefined { return this.#picked }
  set picked(value: string[] | undefined) {
    this.#picked = value
    this.#controller.setPicked(value)
  }

  #max?: number
  get max(): number | undefined { return this.#max }
  set max(value: number | undefined) {
    this.#max = value
    this.#controller.setMax(value)
  }

  #curve?: number
  get curve(): number | undefined { return this.#curve }
  set curve(value: number | undefined) {
    this.#curve = value
    this.#controller.setCurve(value)
  }

  #currency?: string
  get currency(): string | undefined { return this.#currency }
  set currency(value: string | undefined) {
    this.#currency = value
    this.#controller.setCurrency(value)
  }

  #stage?: string
  get stage(): string | undefined { return this.#stage }
  set stage(value: string | undefined) {
    this.#stage = value
    this.#controller.setStage(value)
  }

  #bestLabel?: string
  get bestLabel(): string | undefined { return this.#bestLabel }
  set bestLabel(value: string | undefined) {
    this.#bestLabel = value
    this.#controller.setBestLabel(value)
  }

  #emptyLabel?: string
  get emptyLabel(): string | undefined { return this.#emptyLabel }
  set emptyLabel(value: string | undefined) {
    this.#emptyLabel = value
    this.#controller.setEmptyLabel(value)
  }

  #takenLabel?: string
  get takenLabel(): string | undefined { return this.#takenLabel }
  set takenLabel(value: string | undefined) {
    this.#takenLabel = value
    this.#controller.setTakenLabel(value)
  }

  #totalLabel?: string
  get totalLabel(): string | undefined { return this.#totalLabel }
  set totalLabel(value: string | undefined) {
    this.#totalLabel = value
    this.#controller.setTotalLabel(value)
  }

  #cta?: string
  get cta(): string | undefined { return this.#cta }
  set cta(value: string | undefined) {
    this.#cta = value
    this.#controller.setCta(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineNumberTicker()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "seat-picker")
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
    n7.setAttribute('data-slot', "seat-picker-card")
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "seat-picker-hall")
    const n9 = document.createElement('p')
    n9.setAttribute('data-slot', "seat-picker-stage")
    const n10 = document.createTextNode('')
    n9.append(n10)
    n8.append(n9)
    const n11 = document.createElement('div')
    n11.setAttribute('data-slot', "seat-picker-room")
    n11.setAttribute('role', "group")
    n11.setAttribute('aria-label', "Seats")
    const n12 = document.createComment('each')
    const n12list = keyed(n12, (s: any) => s.id, (s: any) => {
      const n13 = document.createElement('button')
      n13.setAttribute('type', "button")
      n13.setAttribute('data-slot', "seat-picker-seat")
      n13.addEventListener('click', () => controller.pick(s.id))
      const n14 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n14.setAttribute('viewBox', "0 0 12 12")
      n14.setAttribute('aria-hidden', "true")
      const n15 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n15.setAttribute('d', "m2.800 6.300 2.200 2.200 4.200-4.700")
      n14.append(n15)
      n13.append(n14)
      const update = (next: any) => {
        s = next
        attr(n13, 'data-id', s.id)
        attr(n13, 'aria-label', s.aria)
        attr(n13, 'aria-pressed', s.on ? 'true' : 'false')
        attr(n13, 'aria-disabled', s.taken ? 'true' : undefined)
        attr(n13, 'tabindex', s.tab)
        n13.style.setProperty('--x', text(s.x))
        n13.style.setProperty('--y', text(s.y))
        n13.style.setProperty('--turn', text(s.turn))
        n13.style.setProperty('--c', text(s.color))
        n13.style.setProperty('--late', text(s.late))
      }
      update(s)
      return { node: n13, update }
    })
    n11.append(n12)
    const n16 = document.createComment('if')
    const n16show = toggle(n16, () => {
      const n17 = document.createElement('div')
      n17.setAttribute('data-slot', "seat-picker-tip")
      n17.setAttribute('aria-hidden', "true")
      const n18 = document.createElement('small')
      const n19 = document.createTextNode('')
      n18.append(n19)
      n17.append(n18)
      const n20 = document.createElement('b')
      const n21 = document.createTextNode('')
      n20.append(n21)
      n17.append(n20)
      const n22 = document.createElement('small')
      const n23 = document.createTextNode('')
      n22.append(n23)
      n17.append(n22)
      return { nodes: [n17], update: () => {
        n17.style.setProperty('--x', text(state.tip?.x))
        n17.style.setProperty('--y', text(state.tip?.y))
        n17.style.setProperty('--c', text(state.tip?.color))
        n19.data = text(state.tip?.seat)
        n21.data = text(state.tip?.price)
        n23.data = text(state.tip?.kind)
      } }
    }, undefined)
    n11.append(n16)
    n8.append(n11)
    const n24 = document.createElement('ul')
    n24.setAttribute('data-slot', "seat-picker-key")
    const n25 = document.createComment('each')
    const n25list = keyed(n25, (k: any) => k.id, (k: any) => {
      const n26 = document.createElement('li')
      const n27 = document.createElement('i')
      n27.setAttribute('aria-hidden', "true")
      n26.append(n27)
      const n28 = document.createElement('span')
      const n29 = document.createTextNode('')
      n28.append(n29)
      n26.append(n28)
      const n30 = document.createElement('b')
      const n31 = document.createTextNode('')
      n30.append(n31)
      n26.append(n30)
      const update = (next: any) => {
        k = next
        n26.style.setProperty('--c', text(k.color))
        n29.data = text(k.label)
        n31.data = text(k.price)
      }
      update(k)
      return { node: n26, update }
    })
    n24.append(n25)
    const n32 = document.createElement('li')
    n32.setAttribute('data-taken', "")
    const n33 = document.createElement('i')
    n33.setAttribute('aria-hidden', "true")
    n32.append(n33)
    const n34 = document.createElement('span')
    const n35 = document.createTextNode('')
    n34.append(n35)
    n32.append(n34)
    n24.append(n32)
    n8.append(n24)
    n7.append(n8)
    const n36 = document.createElement('aside')
    n36.setAttribute('data-slot', "seat-picker-side")
    const n37 = document.createElement('div')
    n37.setAttribute('data-slot', "seat-picker-best")
    n37.setAttribute('role', "group")
    const n38 = document.createElement('span')
    const n39 = document.createTextNode('')
    n38.append(n39)
    n37.append(n38)
    const n40 = document.createComment('each')
    const n40list = keyed(n40, (c: any) => c.n, (c: any) => {
      const n41 = document.createElement('button')
      n41.setAttribute('type', "button")
      n41.setAttribute('data-slot', "seat-picker-count")
      n41.addEventListener('click', () => controller.best(c.n))
      const n42 = document.createTextNode('')
      n41.append(n42)
      const update = (next: any) => {
        c = next
        attr(n41, 'aria-label', state.bestLabel + ' ' + c.n)
        n42.data = text(c.n)
      }
      update(c)
      return { node: n41, update }
    })
    n37.append(n40)
    n36.append(n37)
    const n43 = document.createComment('if')
    const n43show = toggle(n43, () => {
      const n44 = document.createElement('p')
      n44.setAttribute('data-slot', "seat-picker-empty")
      const n45 = document.createTextNode('')
      n44.append(n45)
      return { nodes: [n44], update: () => {
        n45.data = text(state.emptyLabel)
      } }
    }, () => {
      const n46 = document.createElement('ul')
      n46.setAttribute('data-slot', "seat-picker-list")
      const n47 = document.createComment('each')
      const n47list = keyed(n47, (t: any) => t.id, (t: any) => {
        const n48 = document.createElement('li')
        const n49 = document.createElement('i')
        n49.setAttribute('aria-hidden', "true")
        n48.append(n49)
        const n50 = document.createElement('span')
        const n51 = document.createTextNode('')
        n50.append(n51)
        n48.append(n50)
        const n52 = document.createElement('b')
        const n53 = document.createTextNode('')
        n52.append(n53)
        n48.append(n52)
        const n54 = document.createElement('button')
        n54.setAttribute('type', "button")
        n54.addEventListener('click', () => controller.pick(t.id))
        const n55 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        n55.setAttribute('viewBox', "0 0 12 12")
        n55.setAttribute('aria-hidden', "true")
        const n56 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n56.setAttribute('d', "m3 3 6 6")
        n55.append(n56)
        const n57 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n57.setAttribute('d', "m9 3-6 6")
        n55.append(n57)
        n54.append(n55)
        n48.append(n54)
        const update = (next: any) => {
          t = next
          n48.style.setProperty('--c', text(t.color))
          n51.data = text(t.label)
          n53.data = text(t.price)
          attr(n54, 'aria-label', t.drop)
        }
        update(t)
        return { node: n48, update }
      })
      n46.append(n47)
      return { nodes: [n46], update: () => {
        n47list(state.chosen)
      } }
    })
    n36.append(n43)
    const n58 = document.createElement('p')
    n58.setAttribute('data-slot', "seat-picker-total")
    const n59 = document.createElement('small')
    const n60 = document.createTextNode('')
    n59.append(n60)
    n58.append(n59)
    const n61 = document.createElement('us-number-ticker') as any
    n58.append(n61)
    n36.append(n58)
    const n62 = document.createElement('button')
    n62.setAttribute('type', "button")
    n62.setAttribute('data-slot', "button")
    n62.setAttribute('data-variant', "solid")
    n62.setAttribute('data-agent-confirm', "Book these seats.")
    n62.addEventListener('click', () => controller.book())
    const n63 = document.createTextNode('')
    n62.append(n63)
    n36.append(n62)
    const n64 = document.createElement('span')
    n64.setAttribute('data-slot', "sr-only")
    n64.setAttribute('role', "status")
    const n65 = document.createTextNode('')
    n64.append(n65)
    n36.append(n64)
    n7.append(n36)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n10.data = text(state.stage)
      n11.style.setProperty('--ratio', text(state.ratio))
      n11.style.setProperty('--cell', text(state.cell))
      n12list(state.seats)
      n16show(Boolean(state.tip))
      n25list(state.kinds)
      n35.data = text(state.takenLabel)
      attr(n37, 'aria-label', state.bestLabel)
      n39.data = text(state.bestLabel)
      n40list(state.counts)
      n43show(Boolean(state.none))
      n60.data = text(state.totalLabel)
      if (n61.value !== (state.total)) n61.value = state.total
      if (n61.format !== (state.format)) n61.format = state.format
      n62.toggleAttribute('disabled', Boolean(state.none))
      n63.data = text(state.cta)
      n65.data = text(state.said)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'seat-picker', controller: controller, agent: {'actions':{'pick':'Take a seat, or give it back: pass its id, such as \'C7\'.','best':'Pick the best seats left, side by side: pass how many.','book':'Book the seats picked.'},'confirm':{'book':'Book these seats.'}} })
    root.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSeatPicker(tag = 'us-seat-picker') {
  if (!customElements.get(tag)) customElements.define(tag, SeatPickerElement)
}
