// Generated from registry/integration-hub/integration-hub.spec.mjs: edit the spec, then run `pnpm generate`.
// An integration hub: switch integrations on and beams draw from them into your app.
// <us-integration-hub>: set `heading`, `subheading`, `integrations`, `hub`, `outputs` as properties, listen for "toggle" (the event's detail).
import { createIntegrationHub, type Integration, type BeamNode } from '@uispace/core/blocks/integration-hub'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineAnimatedBeam } from './animated-beam'

export class IntegrationHubElement extends HTMLElement {

  #controller = createIntegrationHub({
    heading: undefined,
    subheading: undefined,
    integrations: [] as Integration[],
    hub: undefined,
    outputs: undefined,
    onToggle: (detail) => this.dispatchEvent(new CustomEvent('toggle', { detail })),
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

  #integrations: Integration[] = [] as Integration[]
  get integrations(): Integration[] { return this.#integrations }
  set integrations(value: Integration[]) {
    this.#integrations = value
    this.#controller.setIntegrations(value)
  }

  #hub?: string
  get hub(): string | undefined { return this.#hub }
  set hub(value: string | undefined) {
    this.#hub = value
    this.#controller.setHub(value)
  }

  #outputs?: BeamNode[]
  get outputs(): BeamNode[] | undefined { return this.#outputs }
  set outputs(value: BeamNode[] | undefined) {
    this.#outputs = value
    this.#controller.setOutputs(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineAnimatedBeam()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "integration-hub")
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
    n7.setAttribute('data-slot', "integration-hub-grid")
    const n8 = document.createElement('ul')
    n8.setAttribute('data-slot', "integration-hub-list")
    const n9 = document.createComment('each')
    const n9list = keyed(n9, (x: any) => x.id, (x: any) => {
      const n10 = document.createElement('li')
      const n11 = document.createElement('span')
      n11.setAttribute('data-slot', "integration-hub-icon")
      n11.setAttribute('aria-hidden', "true")
      const n12 = document.createTextNode('')
      n11.append(n12)
      n10.append(n11)
      const n13 = document.createElement('div')
      const n14 = document.createElement('b')
      const n15 = document.createTextNode('')
      n14.append(n15)
      n13.append(n14)
      const n16 = document.createElement('small')
      const n17 = document.createTextNode('')
      n16.append(n17)
      n13.append(n16)
      n10.append(n13)
      const n18 = document.createElement('button')
      n18.setAttribute('type', "button")
      n18.setAttribute('role', "switch")
      n18.setAttribute('data-slot', "integration-hub-switch")
      n18.addEventListener('click', () => controller.toggle(x.id))
      const n19 = document.createElement('i')
      n18.append(n19)
      n10.append(n18)
      const update = (next: any) => {
        x = next
        n12.data = text(x.icon)
        n15.data = text(x.label)
        n17.data = text(x.text)
        attr(n18, 'aria-checked', x.on ? 'true' : 'false')
        attr(n18, 'aria-label', x.label2)
      }
      update(x)
      return { node: n10, update }
    })
    n8.append(n9)
    n7.append(n8)
    const n20 = document.createElement('article')
    n20.setAttribute('data-slot', "block-panel")
    n20.setAttribute('data-panel', "flow")
    const n21 = document.createElement('header')
    n21.setAttribute('data-slot', "block-panel-head")
    const n22 = document.createElement('h3')
    const n23 = document.createTextNode("Data flow")
    n22.append(n23)
    n21.append(n22)
    const n24 = document.createElement('span')
    n24.setAttribute('data-slot', "block-note")
    n24.setAttribute('aria-live', "polite")
    const n25 = document.createTextNode('')
    n24.append(n25)
    n21.append(n24)
    n20.append(n21)
    const n26 = document.createElement('us-animated-beam') as any
    n20.append(n26)
    n7.append(n20)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n9list(state.list)
      n25.data = text(state.count)
      if (n26.from !== (state.from)) n26.from = state.from
      if (n26.to !== (state.to)) n26.to = state.to
      if (n26.hub !== (state.hub)) n26.hub = state.hub
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'integration-hub', controller: controller, agent: {'actions':{'toggle':'Switch an integration on or off: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineIntegrationHub(tag = 'us-integration-hub') {
  if (!customElements.get(tag)) customElements.define(tag, IntegrationHubElement)
}
