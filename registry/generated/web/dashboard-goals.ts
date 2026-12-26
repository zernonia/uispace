// Generated from registry/dashboard-goals/dashboard-goals.spec.mjs: edit the spec, then run `pnpm generate`.
// Goals as rings that fill to how far along each is, and an overall score on a gauge.
// <us-dashboard-goals>: set `heading`, `subheading`, `goals`, `score`, `scoreLabel`, `zones` as properties, listen for  (the event's detail).
import { createDashboardGoals, type GoalItem, type GaugeZone } from '@uispace/core/blocks/dashboard-goals'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineGaugeChart } from './gauge-chart'
import { defineProgressRing } from './progress-ring'

export class DashboardGoalsElement extends HTMLElement {

  #controller = createDashboardGoals({
    heading: undefined,
    subheading: undefined,
    goals: [] as GoalItem[],
    score: undefined as unknown as number,
    scoreLabel: undefined,
    zones: undefined,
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

  #goals: GoalItem[] = [] as GoalItem[]
  get goals(): GoalItem[] { return this.#goals }
  set goals(value: GoalItem[]) {
    this.#goals = value
    this.#controller.setGoals(value)
  }

  #score: number = undefined as unknown as number
  get score(): number { return this.#score }
  set score(value: number) {
    this.#score = value
    this.#controller.setScore(value)
  }

  #scoreLabel?: string
  get scoreLabel(): string | undefined { return this.#scoreLabel }
  set scoreLabel(value: string | undefined) {
    this.#scoreLabel = value
    this.#controller.setScoreLabel(value)
  }

  #zones?: GaugeZone[]
  get zones(): GaugeZone[] | undefined { return this.#zones }
  set zones(value: GaugeZone[] | undefined) {
    this.#zones = value
    this.#controller.setZones(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineGaugeChart()
    defineProgressRing()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "dashboard-goals")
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
    n7.setAttribute('data-slot', "dashboard-goals-grid")
    const n8 = document.createElement('article')
    n8.setAttribute('data-slot', "block-panel")
    n8.setAttribute('data-panel', "score")
    const n9 = document.createElement('header')
    n9.setAttribute('data-slot', "block-panel-head")
    const n10 = document.createElement('h3')
    const n11 = document.createTextNode('')
    n10.append(n11)
    n9.append(n10)
    n8.append(n9)
    const n12 = document.createElement('us-gauge-chart') as any
    n8.append(n12)
    n7.append(n8)
    const n13 = document.createElement('article')
    n13.setAttribute('data-slot', "block-panel")
    n13.setAttribute('data-panel', "goals")
    const n14 = document.createElement('header')
    n14.setAttribute('data-slot', "block-panel-head")
    const n15 = document.createElement('h3')
    const n16 = document.createTextNode("Quarter goals")
    n15.append(n16)
    n14.append(n15)
    const n17 = document.createElement('span')
    n17.setAttribute('data-slot', "block-note")
    const n18 = document.createTextNode('')
    n17.append(n18)
    n14.append(n17)
    n13.append(n14)
    const n19 = document.createElement('ul')
    n19.setAttribute('data-slot', "dashboard-goals-list")
    const n20 = document.createComment('each')
    const n20list = keyed(n20, (g: any) => g.id, (g: any) => {
      const n21 = document.createElement('li')
      const n22 = document.createElement('us-progress-ring') as any
      n21.append(n22)
      const n23 = document.createElement('div')
      const n24 = document.createElement('b')
      const n25 = document.createTextNode('')
      n24.append(n25)
      n23.append(n24)
      const n26 = document.createElement('small')
      const n27 = document.createTextNode('')
      n26.append(n27)
      n23.append(n26)
      n21.append(n23)
      const update = (next: any) => {
        g = next
        attr(n21, 'data-met', g.met ? '' : undefined)
        if (n22.value !== (g.percent)) n22.value = g.percent
        n25.data = text(g.label)
        n27.data = text(g.text)
      }
      update(g)
      return { node: n21, update }
    })
    n19.append(n20)
    n13.append(n19)
    n7.append(n13)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n11.data = text(state.scoreLabel)
      if (n12.value !== (state.score)) n12.value = state.score
      if (n12.zones !== (state.zones)) n12.zones = state.zones
      if (n12.label !== (state.scoreLabel)) n12.label = state.scoreLabel
      n18.data = text(state.met)
      n20list(state.goals)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-goals', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDashboardGoals(tag = 'us-dashboard-goals') {
  if (!customElements.get(tag)) customElements.define(tag, DashboardGoalsElement)
}
