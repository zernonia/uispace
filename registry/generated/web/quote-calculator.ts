// Generated from registry/quote-calculator/quote-calculator.spec.mjs: edit the spec, then run `pnpm generate`.
// A price people work out themselves: sliders, choices and extras, with the total rolling along and a bar that shows what it is made of.
// <us-quote-calculator>: set `heading`, `subheading`, `fields`, `base`, `baseLabel`, `currency`, `totalLabel`, `note`, `cta` as properties, listen for "change", "send" (the event's detail).
import { createQuoteCalculator, type QuoteField } from '@uispace/core/blocks/quote-calculator'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/radio'
import { defineNumberTicker } from './number-ticker'

export class QuoteCalculatorElement extends HTMLElement {

  #controller = createQuoteCalculator({
    heading: undefined,
    subheading: undefined,
    fields: [] as QuoteField[],
    base: undefined,
    baseLabel: undefined,
    currency: undefined,
    totalLabel: undefined,
    note: undefined,
    cta: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
    onSend: (detail) => this.dispatchEvent(new CustomEvent('send', { detail })),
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

  #fields: QuoteField[] = [] as QuoteField[]
  get fields(): QuoteField[] { return this.#fields }
  set fields(value: QuoteField[]) {
    this.#fields = value
    this.#controller.setFields(value)
  }

  #base?: number
  get base(): number | undefined { return this.#base }
  set base(value: number | undefined) {
    this.#base = value
    this.#controller.setBase(value)
  }

  #baseLabel?: string
  get baseLabel(): string | undefined { return this.#baseLabel }
  set baseLabel(value: string | undefined) {
    this.#baseLabel = value
    this.#controller.setBaseLabel(value)
  }

  #currency?: string
  get currency(): string | undefined { return this.#currency }
  set currency(value: string | undefined) {
    this.#currency = value
    this.#controller.setCurrency(value)
  }

  #totalLabel?: string
  get totalLabel(): string | undefined { return this.#totalLabel }
  set totalLabel(value: string | undefined) {
    this.#totalLabel = value
    this.#controller.setTotalLabel(value)
  }

  #note?: string
  get note(): string | undefined { return this.#note }
  set note(value: string | undefined) {
    this.#note = value
    this.#controller.setNote(value)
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
    n0.setAttribute('data-slot', "quote-calculator")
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
    n7.setAttribute('data-slot', "quote-calculator-card")
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "quote-calculator-form")
    const n9 = document.createComment('each')
    const n9list = keyed(n9, (f: any) => f.id, (f: any) => {
      const n10 = document.createElement('div')
      n10.setAttribute('data-slot', "quote-calculator-field")
      const n11 = document.createComment('if')
      const n11show = toggle(n11, () => {
        const n12 = document.createElement('div')
        n12.setAttribute('data-slot', "quote-calculator-slide")
        const n13 = document.createElement('p')
        const n14 = document.createElement('b')
        const n15 = document.createTextNode('')
        n14.append(n15)
        n13.append(n14)
        const n16 = document.createElement('output')
        const n17 = document.createTextNode('')
        n16.append(n17)
        n13.append(n16)
        n12.append(n13)
        const n18 = document.createElement('input')
        n18.setAttribute('type', "range")
        n18.setAttribute('data-slot', "quote-calculator-range")
        n12.append(n18)
        return { nodes: [n12], update: () => {
          n15.data = text(f.label)
          n17.data = text(f.said)
          attr(n18, 'data-id', f.id)
          attr(n18, 'min', f.min)
          attr(n18, 'max', f.max)
          attr(n18, 'step', f.step)
          attr(n18, 'value', f.number)
          attr(n18, 'aria-label', f.label)
          attr(n18, 'aria-valuetext', f.said)
          n18.style.setProperty('--fill', text(f.fill))
        } }
      }, undefined)
      n10.append(n11)
      const n19 = document.createComment('if')
      const n19show = toggle(n19, () => {
        const n20 = document.createElement('div')
        n20.setAttribute('data-slot', "quote-calculator-choice")
        const n21 = document.createElement('p')
        const n22 = document.createElement('b')
        const n23 = document.createTextNode('')
        n22.append(n23)
        n21.append(n22)
        n20.append(n21)
        const n24 = document.createElement('ui-radio-group')
        n24.setAttribute('data-part', "quote-calculator-options")
        n24.setAttribute('data-variant', "tiles")
        n24.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.answer(f.id, $value) })
        const n25 = document.createComment('each')
        const n25list = keyed(n25, (o: any) => o.value, (o: any) => {
          const n26 = document.createElement('ui-radio')
          const n27 = document.createElement('b')
          const n28 = document.createTextNode('')
          n27.append(n28)
          n26.append(n27)
          const n29 = document.createElement('small')
          const n30 = document.createTextNode('')
          n29.append(n30)
          n26.append(n29)
          const n31 = document.createElement('span')
          const n32 = document.createTextNode('')
          n31.append(n32)
          n26.append(n31)
          const update = (next: any) => {
            o = next
            n28.data = text(o.label)
            n30.data = text(o.note)
            n32.data = text(o.price)
            if ('value' in n26) { const n26$value = o.value; queueMicrotask(() => { if ((n26 as any).value !== n26$value) (n26 as any).value = n26$value }) } else attr(n26, 'value', o.value)
          }
          update(o)
          return { node: n26, update }
        })
        n24.append(n25)
        n20.append(n24)
        return { nodes: [n20], update: () => {
          n23.data = text(f.label)
          attr(n24, 'aria-label', f.label)
          n25list(f.options)
          if ('value' in n24) { const n24$value = f.pick; queueMicrotask(() => { if ((n24 as any).value !== n24$value) (n24 as any).value = n24$value }) } else attr(n24, 'value', f.pick)
        } }
      }, undefined)
      n10.append(n19)
      const n33 = document.createComment('if')
      const n33show = toggle(n33, () => {
        const n34 = document.createElement('button')
        n34.setAttribute('type', "button")
        n34.setAttribute('data-slot', "quote-calculator-extra")
        n34.setAttribute('role', "switch")
        n34.addEventListener('click', () => controller.flip(f.id))
        const n35 = document.createElement('span')
        const n36 = document.createElement('b')
        const n37 = document.createTextNode('')
        n36.append(n37)
        n35.append(n36)
        const n38 = document.createElement('small')
        const n39 = document.createTextNode('')
        n38.append(n39)
        n35.append(n38)
        n34.append(n35)
        const n40 = document.createElement('em')
        const n41 = document.createTextNode('')
        n40.append(n41)
        n34.append(n40)
        const n42 = document.createElement('i')
        n42.setAttribute('aria-hidden', "true")
        n34.append(n42)
        return { nodes: [n34], update: () => {
          attr(n34, 'aria-checked', f.on ? 'true' : 'false')
          n37.data = text(f.label)
          n39.data = text(f.note)
          n41.data = text(f.price)
        } }
      }, undefined)
      n10.append(n33)
      const update = (next: any) => {
        f = next
        n10.style.setProperty('--c', text(f.color))
        n11show(Boolean(f.range))
        n19show(Boolean(f.choice))
        n33show(Boolean(f.extra))
      }
      update(f)
      return { node: n10, update }
    })
    n8.append(n9)
    n7.append(n8)
    const n43 = document.createElement('aside')
    n43.setAttribute('data-slot', "quote-calculator-sum")
    const n44 = document.createElement('small')
    const n45 = document.createTextNode('')
    n44.append(n45)
    n43.append(n44)
    const n46 = document.createElement('p')
    n46.setAttribute('data-slot', "quote-calculator-total")
    const n47 = document.createElement('us-number-ticker') as any
    n46.append(n47)
    n43.append(n46)
    const n48 = document.createElement('div')
    n48.setAttribute('data-slot', "quote-calculator-bar")
    n48.setAttribute('aria-hidden', "true")
    const n49 = document.createComment('each')
    const n49list = keyed(n49, (p: any) => p.id, (p: any) => {
      const n50 = document.createElement('i')
      const update = (next: any) => {
        p = next
        n50.style.setProperty('--c', text(p.color))
        n50.style.setProperty('--w', text(p.share))
      }
      update(p)
      return { node: n50, update }
    })
    n48.append(n49)
    n43.append(n48)
    const n51 = document.createElement('ul')
    n51.setAttribute('data-slot', "quote-calculator-lines")
    const n52 = document.createComment('each')
    const n52list = keyed(n52, (l: any) => l.id, (l: any) => {
      const n53 = document.createElement('li')
      const n54 = document.createElement('i')
      n54.setAttribute('aria-hidden', "true")
      n53.append(n54)
      const n55 = document.createElement('span')
      const n56 = document.createTextNode('')
      n55.append(n56)
      n53.append(n55)
      const n57 = document.createElement('b')
      const n58 = document.createTextNode('')
      n57.append(n58)
      n53.append(n57)
      const update = (next: any) => {
        l = next
        n53.style.setProperty('--c', text(l.color))
        n56.data = text(l.label)
        n58.data = text(l.money)
      }
      update(l)
      return { node: n53, update }
    })
    n51.append(n52)
    n43.append(n51)
    const n59 = document.createElement('button')
    n59.setAttribute('type', "button")
    n59.setAttribute('data-slot', "button")
    n59.setAttribute('data-variant', "solid")
    n59.setAttribute('data-agent-confirm', "Send this quote request.")
    n59.addEventListener('click', () => controller.send())
    const n60 = document.createTextNode('')
    n59.append(n60)
    n43.append(n59)
    const n61 = document.createComment('if')
    const n61show = toggle(n61, () => {
      const n62 = document.createElement('small')
      n62.setAttribute('data-slot', "quote-calculator-note")
      const n63 = document.createTextNode('')
      n62.append(n63)
      return { nodes: [n62], update: () => {
        n63.data = text(state.note)
      } }
    }, undefined)
    n43.append(n61)
    n7.append(n43)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n9list(state.fields)
      n45.data = text(state.totalLabel)
      if (n47.value !== (state.total)) n47.value = state.total
      if (n47.format !== (state.format)) n47.format = state.format
      n49list(state.parts)
      n52list(state.lines)
      n60.data = text(state.cta)
      n61show(Boolean(state.note))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'quote-calculator', controller: controller, agent: {'actions':{'answer':'Answer one question: pass its id and a number, an option’s value, or true or false.','send':'Send the quote.'},'confirm':{'send':'Send this quote request.'}} })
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

export function defineQuoteCalculator(tag = 'us-quote-calculator') {
  if (!customElements.get(tag)) customElements.define(tag, QuoteCalculatorElement)
}
