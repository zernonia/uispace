// Generated from registry/flip-counter/flip-counter.spec.mjs: edit the spec, then run `pnpm generate`.
// A number on split-flap cards. Change it and every digit falls through the ones in between, several cards in the air at once. Or give it a date, and it counts down the days.
// <us-flip-counter>: set `value`, `from`, `to`, `since`, `offset`, `digits`, `decimals`, `leading`, `trailing`, `separator`, `duration`, `units`, `label` as properties, listen for "done" (the event's detail).
import { createFlipCounter, type FlipUnits } from '@uispace/core/flip-counter'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class FlipCounterElement extends HTMLElement {

  #controller = createFlipCounter({
    value: undefined,
    from: undefined,
    to: undefined,
    since: undefined,
    offset: undefined,
    digits: undefined,
    decimals: undefined,
    leading: undefined,
    trailing: undefined,
    separator: undefined,
    duration: undefined,
    units: undefined,
    label: undefined,
    onDone: (detail) => this.dispatchEvent(new CustomEvent('done', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #value?: number
  get value(): number | undefined { return this.#value }
  set value(value: number | undefined) {
    this.#value = value
    this.#controller.setValue(value)
  }

  #from?: number
  get from(): number | undefined { return this.#from }
  set from(value: number | undefined) {
    this.#from = value
    this.#controller.setFrom(value)
  }

  #to?: number
  get to(): number | undefined { return this.#to }
  set to(value: number | undefined) {
    this.#to = value
    this.#controller.setTo(value)
  }

  #since?: number
  get since(): number | undefined { return this.#since }
  set since(value: number | undefined) {
    this.#since = value
    this.#controller.setSince(value)
  }

  #offset?: number
  get offset(): number | undefined { return this.#offset }
  set offset(value: number | undefined) {
    this.#offset = value
    this.#controller.setOffset(value)
  }

  #digits?: number
  get digits(): number | undefined { return this.#digits }
  set digits(value: number | undefined) {
    this.#digits = value
    this.#controller.setDigits(value)
  }

  #decimals?: number
  get decimals(): number | undefined { return this.#decimals }
  set decimals(value: number | undefined) {
    this.#decimals = value
    this.#controller.setDecimals(value)
  }

  #leading?: string
  get leading(): string | undefined { return this.#leading }
  set leading(value: string | undefined) {
    this.#leading = value
    this.#controller.setLeading(value)
  }

  #trailing?: string
  get trailing(): string | undefined { return this.#trailing }
  set trailing(value: string | undefined) {
    this.#trailing = value
    this.#controller.setTrailing(value)
  }

  #separator?: string
  get separator(): string | undefined { return this.#separator }
  set separator(value: string | undefined) {
    this.#separator = value
    this.#controller.setSeparator(value)
  }

  #duration?: number
  get duration(): number | undefined { return this.#duration }
  set duration(value: number | undefined) {
    this.#duration = value
    this.#controller.setDuration(value)
  }

  #units?: FlipUnits
  get units(): FlipUnits | undefined { return this.#units }
  set units(value: FlipUnits | undefined) {
    this.#units = value
    this.#controller.setUnits(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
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
    n0.setAttribute('data-slot', "flip-counter")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('span')
    n1.setAttribute('data-slot', "sr-only")
    const n2 = document.createTextNode('')
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createComment('if')
    const n3show = toggle(n3, () => {
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "flip-counter-affix")
      n4.setAttribute('aria-hidden', "true")
      const n5 = document.createTextNode('')
      n4.append(n5)
      return { nodes: [n4], update: () => {
        n5.data = text(state.leading)
      } }
    }, undefined)
    n0.append(n3)
    const n6 = document.createComment('each')
    const n6list = keyed(n6, (g: any) => g.key, (g: any) => {
      const n7 = document.createElement('span')
      n7.setAttribute('data-slot', "flip-counter-group")
      n7.setAttribute('aria-hidden', "true")
      const n8 = document.createElement('span')
      n8.setAttribute('data-slot', "flip-counter-cells")
      const n9 = document.createComment('each')
      const n9list = keyed(n9, (c: any) => c.key, (c: any) => {
        const n10 = document.createElement('span')
        n10.setAttribute('data-slot', "flip-counter-place")
        const n11 = document.createComment('if')
        const n11show = toggle(n11, () => {
          const n12 = document.createElement('span')
          n12.setAttribute('data-slot', "flip-counter-cell")
          const n13 = document.createElement('span')
          n13.setAttribute('data-slot', "flip-counter-top")
          n12.append(n13)
          const n14 = document.createElement('span')
          n14.setAttribute('data-slot', "flip-counter-bottom")
          n12.append(n14)
          const n15 = document.createElement('span')
          n15.setAttribute('data-slot', "flip-counter-leaf")
          const n16 = document.createElement('span')
          n16.setAttribute('data-slot', "flip-counter-front")
          n15.append(n16)
          const n17 = document.createElement('span')
          n17.setAttribute('data-slot', "flip-counter-back")
          n15.append(n17)
          n12.append(n15)
          const n18 = document.createElement('span')
          n18.setAttribute('data-slot', "flip-counter-leaf")
          const n19 = document.createElement('span')
          n19.setAttribute('data-slot', "flip-counter-front")
          n18.append(n19)
          const n20 = document.createElement('span')
          n20.setAttribute('data-slot', "flip-counter-back")
          n18.append(n20)
          n12.append(n18)
          const n21 = document.createElement('span')
          n21.setAttribute('data-slot', "flip-counter-leaf")
          const n22 = document.createElement('span')
          n22.setAttribute('data-slot', "flip-counter-front")
          n21.append(n22)
          const n23 = document.createElement('span')
          n23.setAttribute('data-slot', "flip-counter-back")
          n21.append(n23)
          n12.append(n21)
          return { nodes: [n12], update: () => {
            attr(n12, 'data-cell', c.id)
            attr(n13, 'data-char', c.first)
            attr(n14, 'data-char', c.first)
          } }
        }, undefined)
        n10.append(n11)
        const n24 = document.createComment('if')
        const n24show = toggle(n24, () => {
          const n25 = document.createElement('span')
          n25.setAttribute('data-slot', "flip-counter-sign")
          const n26 = document.createTextNode('')
          n25.append(n26)
          return { nodes: [n25], update: () => {
            n26.data = text(c.char)
          } }
        }, undefined)
        n10.append(n24)
        const update = (next: any) => {
          c = next
          attr(n10, 'data-idle', c.idle ? '' : undefined)
          attr(n10, 'data-digit', c.digit ? '' : undefined)
          n11show(Boolean(c.digit))
          n24show(Boolean(!c.digit))
        }
        update(c)
        return { node: n10, update }
      })
      n8.append(n9)
      n7.append(n8)
      const n27 = document.createComment('if')
      const n27show = toggle(n27, () => {
        const n28 = document.createElement('small')
        n28.setAttribute('data-slot', "flip-counter-label")
        const n29 = document.createTextNode('')
        n28.append(n29)
        return { nodes: [n28], update: () => {
          n29.data = text(g.label)
        } }
      }, undefined)
      n7.append(n27)
      const update = (next: any) => {
        g = next
        n9list(g.cells)
        n27show(Boolean(g.label))
      }
      update(g)
      return { node: n7, update }
    })
    n0.append(n6)
    const n30 = document.createComment('if')
    const n30show = toggle(n30, () => {
      const n31 = document.createElement('span')
      n31.setAttribute('data-slot', "flip-counter-affix")
      n31.setAttribute('aria-hidden', "true")
      const n32 = document.createTextNode('')
      n31.append(n32)
      return { nodes: [n31], update: () => {
        n32.data = text(state.trailing)
      } }
    }, undefined)
    n0.append(n30)
    const update = () => {
      state = controller.getState()
      attr(n0, 'role', state.timer ? 'timer' : undefined)
      attr(n0, 'data-timer', state.timer ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n2.data = text(state.said)
      n3show(Boolean(state.leading))
      n6list(state.groups)
      n30show(Boolean(state.trailing))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'flip-counter', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFlipCounter(tag = 'us-flip-counter') {
  if (!customElements.get(tag)) customElements.define(tag, FlipCounterElement)
}
