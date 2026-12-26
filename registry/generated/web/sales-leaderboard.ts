// Generated from registry/sales-leaderboard/sales-leaderboard.spec.mjs: edit the spec, then run `pnpm generate`.
// A sales leaderboard: reps ranked, a bar chart and the total; switch the period to re-rank.
// <us-sales-leaderboard>: set `heading`, `subheading`, `reps`, `periods`, `period`, `currency` as properties, listen for "periodchange" (the event's detail).
import { createSalesLeaderboard, type Rep } from '@uispace/core/blocks/sales-leaderboard'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineNumberTicker } from './number-ticker'
import { definePillTabs } from './pill-tabs'
import { defineBarChart } from './bar-chart'

export class SalesLeaderboardElement extends HTMLElement {

  #controller = createSalesLeaderboard({
    heading: undefined,
    subheading: undefined,
    reps: [] as Rep[],
    periods: [] as { id: string; label: string }[],
    period: undefined,
    currency: undefined,
    onPeriodChange: (detail) => this.dispatchEvent(new CustomEvent('periodchange', { detail })),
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

  #reps: Rep[] = [] as Rep[]
  get reps(): Rep[] { return this.#reps }
  set reps(value: Rep[]) {
    this.#reps = value
    this.#controller.setReps(value)
  }

  #periods: { id: string; label: string }[] = [] as { id: string; label: string }[]
  get periods(): { id: string; label: string }[] { return this.#periods }
  set periods(value: { id: string; label: string }[]) {
    this.#periods = value
    this.#controller.setPeriods(value)
  }

  #period?: string
  get period(): string | undefined { return this.#period }
  set period(value: string | undefined) {
    this.#period = value
    this.#controller.setPeriod(value)
  }

  #currency?: string
  get currency(): string | undefined { return this.#currency }
  set currency(value: string | undefined) {
    this.#currency = value
    this.#controller.setCurrency(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineNumberTicker()
    definePillTabs()
    defineBarChart()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "sales-leaderboard")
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
    n7.setAttribute('data-slot', "sales-leaderboard-bar")
    const n8 = document.createElement('p')
    const n9 = document.createElement('small')
    const n10 = document.createTextNode("Closed this period")
    n9.append(n10)
    n8.append(n9)
    const n11 = document.createElement('b')
    const n12 = document.createElement('us-number-ticker') as any
    n11.append(n12)
    n8.append(n11)
    n7.append(n8)
    const n13 = document.createElement('us-pill-tabs') as any
    n13.addEventListener('change', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.pick($event.item.id) })
    n7.append(n13)
    n0.append(n7)
    const n14 = document.createElement('div')
    n14.setAttribute('data-slot', "sales-leaderboard-grid")
    const n15 = document.createElement('ol')
    n15.setAttribute('data-slot', "sales-leaderboard-list")
    const n16 = document.createComment('each')
    const n16list = keyed(n16, (r: any) => r.id, (r: any) => {
      const n17 = document.createElement('li')
      const n18 = document.createElement('span')
      n18.setAttribute('data-slot', "sales-leaderboard-rank")
      const n19 = document.createTextNode('')
      n18.append(n19)
      n17.append(n18)
      const n20 = document.createElement('span')
      n20.setAttribute('data-slot', "social-post-avatar")
      n20.setAttribute('aria-hidden', "true")
      const n21 = document.createComment('if')
      const n21show = toggle(n21, () => {
        const n22 = document.createElement('img')
        n22.setAttribute('alt', "")
        n22.setAttribute('decoding', "async")
        return { nodes: [n22], update: () => {
          attr(n22, 'src', r.avatar)
        } }
      }, undefined)
      n20.append(n21)
      const n23 = document.createTextNode('')
      n20.append(n23)
      n17.append(n20)
      const n24 = document.createElement('b')
      const n25 = document.createTextNode('')
      n24.append(n25)
      n17.append(n24)
      const n26 = document.createElement('span')
      const n27 = document.createTextNode('')
      n26.append(n27)
      n17.append(n26)
      const update = (next: any) => {
        r = next
        attr(n17, 'data-top', r.top ? '' : undefined)
        n19.data = text(r.rank)
        n21show(Boolean(r.avatar))
        n23.data = text(r.initials)
        n25.data = text(r.name)
        n27.data = text(r.amount)
      }
      update(r)
      return { node: n17, update }
    })
    n15.append(n16)
    n14.append(n15)
    const n28 = document.createElement('article')
    n28.setAttribute('data-slot', "block-panel")
    n28.setAttribute('data-panel', "bars")
    const n29 = document.createElement('header')
    n29.setAttribute('data-slot', "block-panel-head")
    const n30 = document.createElement('h3')
    const n31 = document.createTextNode("By rep")
    n30.append(n31)
    n29.append(n30)
    n28.append(n29)
    const n32 = document.createElement('us-bar-chart') as any
    n28.append(n32)
    n14.append(n28)
    n0.append(n14)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n12.value !== (state.total)) n12.value = state.total
      if (n12.format !== (state.format)) n12.format = state.format
      if (n13.items !== (state.tabs)) n13.items = state.tabs
      if (n13.value !== (state.periodId)) n13.value = state.periodId
      n16list(state.board)
      if (n32.data !== (state.bars)) n32.data = state.bars
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'sales-leaderboard', controller: controller, agent: {'actions':{'pick':'Switch the period: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSalesLeaderboard(tag = 'us-sales-leaderboard') {
  if (!customElements.get(tag)) customElements.define(tag, SalesLeaderboardElement)
}
