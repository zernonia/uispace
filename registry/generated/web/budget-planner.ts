// Generated from registry/budget-planner/budget-planner.spec.mjs: edit the spec, then run `pnpm generate`.
// A budget planner: two ratio sliders split income into spending and saving, and spending into needs and wants; the donut follows.
// <us-budget-planner>: set `heading`, `subheading`, `income`, `save`, `needs`, `currency` as properties, listen for "change" (the event's detail).
import { createBudgetPlanner } from '@uispace/core/blocks/budget-planner'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineRatioSlider } from './ratio-slider'
import { defineDonutChart } from './donut-chart'

export class BudgetPlannerElement extends HTMLElement {

  #controller = createBudgetPlanner({
    heading: undefined,
    subheading: undefined,
    income: undefined as unknown as number,
    save: undefined,
    needs: undefined,
    currency: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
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

  #income: number = undefined as unknown as number
  get income(): number { return this.#income }
  set income(value: number) {
    this.#income = value
    this.#controller.setIncome(value)
  }

  #save?: number
  get save(): number | undefined { return this.#save }
  set save(value: number | undefined) {
    this.#save = value
    this.#controller.setSave(value)
  }

  #needs?: number
  get needs(): number | undefined { return this.#needs }
  set needs(value: number | undefined) {
    this.#needs = value
    this.#controller.setNeeds(value)
  }

  #currency?: string
  get currency(): string | undefined { return this.#currency }
  set currency(value: string | undefined) {
    this.#currency = value
    this.#controller.setCurrency(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineRatioSlider()
    defineDonutChart()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "budget-planner")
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
    n7.setAttribute('data-slot', "budget-planner-grid")
    const n8 = document.createElement('article')
    n8.setAttribute('data-slot', "block-panel")
    n8.setAttribute('data-panel', "split")
    const n9 = document.createElement('header')
    n9.setAttribute('data-slot', "block-panel-head")
    const n10 = document.createElement('h3')
    const n11 = document.createTextNode('')
    n10.append(n11)
    n9.append(n10)
    const n12 = document.createElement('span')
    n12.setAttribute('data-slot', "block-note")
    const n13 = document.createTextNode("a month")
    n12.append(n13)
    n9.append(n12)
    n8.append(n9)
    const n14 = document.createElement('p')
    n14.setAttribute('data-slot', "block-note")
    const n15 = document.createTextNode("Spend or save")
    n14.append(n15)
    n8.append(n14)
    const n16 = document.createElement('us-ratio-slider') as any
    n16.leftLabel = "Spend"
    n16.rightLabel = "Save"
    n16.addEventListener('change', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.spend($event.value) })
    n8.append(n16)
    const n17 = document.createElement('p')
    n17.setAttribute('data-slot', "block-note")
    const n18 = document.createTextNode("Of what you spend")
    n17.append(n18)
    n8.append(n17)
    const n19 = document.createElement('us-ratio-slider') as any
    n19.leftLabel = "Needs"
    n19.rightLabel = "Wants"
    n19.addEventListener('change', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.needs($event.value) })
    n8.append(n19)
    n7.append(n8)
    const n20 = document.createElement('article')
    n20.setAttribute('data-slot', "block-panel")
    n20.setAttribute('data-panel', "result")
    const n21 = document.createElement('header')
    n21.setAttribute('data-slot', "block-panel-head")
    const n22 = document.createElement('h3')
    const n23 = document.createTextNode("Your month")
    n22.append(n23)
    n21.append(n22)
    n20.append(n21)
    const n24 = document.createElement('us-donut-chart') as any
    n24.label = "Monthly"
    n20.append(n24)
    const n25 = document.createElement('dl')
    n25.setAttribute('data-slot', "block-figures")
    const n26 = document.createComment('each')
    const n26list = keyed(n26, (f: any) => f.id, (f: any) => {
      const n27 = document.createElement('div')
      const n28 = document.createElement('dt')
      const n29 = document.createTextNode('')
      n28.append(n29)
      const n30 = document.createTextNode(" · ")
      n28.append(n30)
      const n31 = document.createTextNode('')
      n28.append(n31)
      n27.append(n28)
      const n32 = document.createElement('dd')
      const n33 = document.createTextNode('')
      n32.append(n33)
      n27.append(n32)
      const update = (next: any) => {
        f = next
        n29.data = text(f.label)
        n31.data = text(f.share)
        n33.data = text(f.value)
      }
      update(f)
      return { node: n27, update }
    })
    n25.append(n26)
    n20.append(n25)
    const n34 = document.createElement('p')
    n34.setAttribute('data-slot', "block-note")
    n34.setAttribute('aria-live', "polite")
    const n35 = document.createTextNode('')
    n34.append(n35)
    n20.append(n34)
    n7.append(n20)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n11.data = text(state.income)
      if (n16.value !== (state.spend)) n16.value = state.spend
      if (n16.step !== (5)) n16.step = 5
      if (n19.value !== (state.needsShare)) n19.value = state.needsShare
      if (n19.step !== (5)) n19.step = 5
      if (n24.data !== (state.slices)) n24.data = state.slices
      n26list(state.figures)
      n35.data = text(state.yearly)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'budget-planner', controller: controller, agent: {'actions':{'spend':'Set the share of income that is spent, 0 to 100; the rest is saved.','needs':'Set the share of spending that goes on needs, 0 to 100; the rest is wants.'}} })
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

export function defineBudgetPlanner(tag = 'us-budget-planner') {
  if (!customElements.get(tag)) customElements.define(tag, BudgetPlannerElement)
}
