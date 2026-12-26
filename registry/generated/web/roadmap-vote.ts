// Generated from registry/roadmap-vote/roadmap-vote.spec.mjs: edit the spec, then run `pnpm generate`.
// A roadmap you rank: drag features into your order, see where each stands, and save your vote.
// <us-roadmap-vote>: set `heading`, `subheading`, `items`, `stages`, `stage` as properties, listen for "reorder" (the event's detail).
import { createRoadmapVote, type SortableItem, type Step } from '@uispace/core/blocks/roadmap-vote'
import { attr, text, toggle } from '@uispace/web/render'
import { defineSortableList } from './sortable-list'
import { defineSteps } from './steps'

export class RoadmapVoteElement extends HTMLElement {

  #controller = createRoadmapVote({
    heading: undefined,
    subheading: undefined,
    items: [] as SortableItem[],
    stages: [] as Step[],
    stage: undefined,
    onReorder: (detail) => this.dispatchEvent(new CustomEvent('reorder', { detail })),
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

  #items: SortableItem[] = [] as SortableItem[]
  get items(): SortableItem[] { return this.#items }
  set items(value: SortableItem[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #stages: Step[] = [] as Step[]
  get stages(): Step[] { return this.#stages }
  set stages(value: Step[]) {
    this.#stages = value
    this.#controller.setStages(value)
  }

  #stage?: number
  get stage(): number | undefined { return this.#stage }
  set stage(value: number | undefined) {
    this.#stage = value
    this.#controller.setStage(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineSortableList()
    defineSteps()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "roadmap-vote")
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
    n7.setAttribute('data-slot', "roadmap-vote-grid")
    const n8 = document.createElement('article')
    n8.setAttribute('data-slot', "block-panel")
    n8.setAttribute('data-panel', "rank")
    const n9 = document.createElement('header')
    n9.setAttribute('data-slot', "block-panel-head")
    const n10 = document.createElement('h3')
    const n11 = document.createTextNode("Drag to rank")
    n10.append(n11)
    n9.append(n10)
    n8.append(n9)
    const n12 = document.createElement('us-sortable-list') as any
    n12.addEventListener('reorder', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.reorder($event.items) })
    n8.append(n12)
    const n13 = document.createElement('div')
    n13.setAttribute('data-slot', "block-actions")
    const n14 = document.createElement('small')
    n14.setAttribute('aria-live', "polite")
    const n15 = document.createTextNode('')
    n14.append(n15)
    n13.append(n14)
    const n16 = document.createElement('button')
    n16.setAttribute('type', "button")
    n16.setAttribute('data-slot', "button")
    n16.setAttribute('data-variant', "solid")
    n16.addEventListener('click', () => controller.save())
    const n17 = document.createTextNode('')
    n16.append(n17)
    n13.append(n16)
    n8.append(n13)
    n7.append(n8)
    const n18 = document.createElement('article')
    n18.setAttribute('data-slot', "block-panel")
    n18.setAttribute('data-panel', "stage")
    const n19 = document.createElement('header')
    n19.setAttribute('data-slot', "block-panel-head")
    const n20 = document.createElement('h3')
    const n21 = document.createTextNode("Where we are")
    n20.append(n21)
    n19.append(n20)
    n18.append(n19)
    const n22 = document.createElement('us-steps') as any
    n18.append(n22)
    n7.append(n18)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n12.items !== (state.items)) n12.items = state.items
      n15.data = text(state.top)
      n16.toggleAttribute('disabled', Boolean(!state.changed || state.saved))
      n17.data = text(state.saveLabel)
      if (n22.items !== (state.stages)) n22.items = state.stages
      if (n22.current !== (state.stage)) n22.current = state.stage
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'roadmap-vote', controller: controller, agent: {'actions':{'save':'Save the vote in its current order.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineRoadmapVote(tag = 'us-roadmap-vote') {
  if (!customElements.get(tag)) customElements.define(tag, RoadmapVoteElement)
}
