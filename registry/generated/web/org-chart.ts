// Generated from registry/org-chart/org-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Who reports to whom. Teams fold and unfold from the person who leads them; drag to look around, zoom, and walk it with the arrow keys.
// <us-org-chart>: set `people`, `picked`, `label` as properties, listen for "pick" (the event's detail).
import { createOrgChart, type OrgPerson } from '@uispace/core/org-chart'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class OrgChartElement extends HTMLElement {

  #controller = createOrgChart({
    people: [] as OrgPerson[],
    picked: undefined,
    label: undefined,
    onPick: (detail) => this.dispatchEvent(new CustomEvent('pick', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #people: OrgPerson[] = [] as OrgPerson[]
  get people(): OrgPerson[] { return this.#people }
  set people(value: OrgPerson[]) {
    this.#people = value
    this.#controller.setPeople(value)
  }

  #picked?: string
  get picked(): string | undefined { return this.#picked }
  set picked(value: string | undefined) {
    this.#picked = value
    this.#controller.setPicked(value)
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
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "org-chart")
    n0.setAttribute('role', "group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "org-chart-view")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "org-chart-sheet")
    const n3 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n3.setAttribute('data-slot', "org-chart-lines")
    n3.setAttribute('aria-hidden', "true")
    const n4 = document.createComment('each')
    const n4list = keyed(n4, (l: any) => l.id, (l: any) => {
      const n5 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      const update = (next: any) => {
        l = next
        attr(n5, 'd', l.d)
        attr(n5, 'data-lit', l.lit ? '' : undefined)
      }
      update(l)
      return { node: n5, update }
    })
    n3.append(n4)
    n2.append(n3)
    const n6 = document.createComment('each')
    const n6list = keyed(n6, (c: any) => c.id, (c: any) => {
      const n7 = document.createElement('div')
      n7.setAttribute('data-slot', "org-chart-card")
      const n8 = document.createElement('button')
      n8.setAttribute('type', "button")
      n8.setAttribute('data-slot', "org-chart-press")
      n8.addEventListener('click', () => controller.pick(c.id))
      const n9 = document.createComment('if')
      const n9show = toggle(n9, () => {
        const n10 = document.createElement('img')
        n10.setAttribute('alt', "")
        n10.setAttribute('draggable', "false")
        n10.setAttribute('decoding', "async")
        return { nodes: [n10], update: () => {
          attr(n10, 'src', c.image)
        } }
      }, () => {
        const n11 = document.createElement('i')
        const n12 = document.createTextNode('')
        n11.append(n12)
        return { nodes: [n11], update: () => {
          n12.data = text(c.initials)
        } }
      })
      n8.append(n9)
      const n13 = document.createElement('span')
      const n14 = document.createElement('b')
      const n15 = document.createTextNode('')
      n14.append(n15)
      n13.append(n14)
      const n16 = document.createElement('small')
      const n17 = document.createTextNode('')
      n16.append(n17)
      n13.append(n16)
      n8.append(n13)
      n7.append(n8)
      const n18 = document.createComment('if')
      const n18show = toggle(n18, () => {
        const n19 = document.createElement('button')
        n19.setAttribute('type', "button")
        n19.setAttribute('data-slot', "org-chart-fold")
        n19.addEventListener('click', () => controller.fold(c.id))
        const n20 = document.createElement('span')
        const n21 = document.createTextNode('')
        n20.append(n21)
        n19.append(n20)
        const n22 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        n22.setAttribute('viewBox', "0 0 16 16")
        n22.setAttribute('aria-hidden', "true")
        const n23 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n23.setAttribute('d', "m4.5 6.5 3.500 3.500 3.500-3.500")
        n22.append(n23)
        n19.append(n22)
        return { nodes: [n19], update: () => {
          attr(n19, 'aria-label', c.foldLabel)
          attr(n19, 'aria-expanded', c.open ? 'true' : 'false')
          n21.data = text(c.count)
        } }
      }, undefined)
      n7.append(n18)
      const update = (next: any) => {
        c = next
        attr(n7, 'data-id', c.id)
        attr(n7, 'data-picked', c.picked ? '' : undefined)
        attr(n7, 'data-chain', c.chain ? '' : undefined)
        n7.style.setProperty('--c', text(c.color))
        n7.style.setProperty('--x', text(c.x))
        n7.style.setProperty('--y', text(c.y))
        attr(n8, 'aria-label', c.aria)
        attr(n8, 'aria-pressed', c.picked ? 'true' : 'false')
        n9show(Boolean(c.image))
        n15.data = text(c.name)
        n17.data = text(c.role)
        n18show(Boolean(c.team))
      }
      update(c)
      return { node: n7, update }
    })
    n2.append(n6)
    n1.append(n2)
    n0.append(n1)
    const n24 = document.createElement('div')
    n24.setAttribute('data-slot', "org-chart-tools")
    n24.setAttribute('role', "toolbar")
    n24.setAttribute('aria-label', "Zoom")
    const n25 = document.createElement('button')
    n25.setAttribute('type', "button")
    n25.setAttribute('data-slot', "org-chart-tool")
    n25.setAttribute('aria-label', "Further away")
    n25.addEventListener('click', () => controller.zoom(-1))
    const n26 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n26.setAttribute('viewBox', "0 0 16 16")
    n26.setAttribute('aria-hidden', "true")
    const n27 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n27.setAttribute('d', "M3.500 8h9")
    n26.append(n27)
    n25.append(n26)
    n24.append(n25)
    const n28 = document.createElement('span')
    n28.setAttribute('data-slot', "org-chart-percent")
    n28.setAttribute('aria-live', "polite")
    const n29 = document.createTextNode('')
    n28.append(n29)
    n24.append(n28)
    const n30 = document.createElement('button')
    n30.setAttribute('type', "button")
    n30.setAttribute('data-slot', "org-chart-tool")
    n30.setAttribute('aria-label', "Closer")
    n30.addEventListener('click', () => controller.zoom(1))
    const n31 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n31.setAttribute('viewBox', "0 0 16 16")
    n31.setAttribute('aria-hidden', "true")
    const n32 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n32.setAttribute('d', "M3.500 8h9")
    n31.append(n32)
    const n33 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n33.setAttribute('d', "M8 3.500v9")
    n31.append(n33)
    n30.append(n31)
    n24.append(n30)
    const n34 = document.createElement('button')
    n34.setAttribute('type', "button")
    n34.setAttribute('data-slot', "org-chart-tool")
    n34.setAttribute('aria-label', "Show everyone")
    n34.addEventListener('click', () => controller.fit())
    const n35 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n35.setAttribute('viewBox', "0 0 16 16")
    n35.setAttribute('aria-hidden', "true")
    const n36 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n36.setAttribute('d', "M2.500 6V3.500a1 1 0 0 1 1-1H6")
    n35.append(n36)
    const n37 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n37.setAttribute('d', "M10 2.500h2.500a1 1 0 0 1 1 1V6")
    n35.append(n37)
    const n38 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n38.setAttribute('d', "M13.500 10v2.500a1 1 0 0 1-1 1H10")
    n35.append(n38)
    const n39 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n39.setAttribute('d', "M6 13.500H3.500a1 1 0 0 1-1-1V10")
    n35.append(n39)
    n34.append(n35)
    n24.append(n34)
    n0.append(n24)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'data-grabbing', state.grabbing ? '' : undefined)
      n2.style.setProperty('--w', text(state.w))
      n2.style.setProperty('--h', text(state.h))
      n4list(state.lines)
      n6list(state.cards)
      n29.data = text(state.percent)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'org-chart', controller: controller, agent: {'actions':{'find':'Unfold down to a person and bring them to the middle: pass their id.','fold':'Fold or unfold a person’s team: pass their id.','pick':'Pick a person: pass their id.','zoom':'Closer or further: pass 1 or -1.','fit':'Show the whole chart.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineOrgChart(tag = 'us-org-chart') {
  if (!customElements.get(tag)) customElements.define(tag, OrgChartElement)
}
