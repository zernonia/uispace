// Generated from registry/api-explorer/api-explorer.spec.mjs: edit the spec, then run `pnpm generate`.
// An API explorer: pick an endpoint, Send, and see the request and the JSON that comes back.
// <us-api-explorer>: set `heading`, `subheading`, `endpoints`, `base` as properties, listen for "send" (the event's detail).
import { createApiExplorer, type Endpoint } from '@uispace/core/blocks/api-explorer'
import { attr, text, toggle } from '@uispace/web/render'
import { defineNativeSelect } from './native-select'
import { defineSpinner } from './spinner'
import { defineCodeBlock } from './code-block'
import { defineJsonViewer } from './json-viewer'

export class ApiExplorerElement extends HTMLElement {

  #controller = createApiExplorer({
    heading: undefined,
    subheading: undefined,
    endpoints: [] as Endpoint[],
    base: undefined,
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

  #endpoints: Endpoint[] = [] as Endpoint[]
  get endpoints(): Endpoint[] { return this.#endpoints }
  set endpoints(value: Endpoint[]) {
    this.#endpoints = value
    this.#controller.setEndpoints(value)
  }

  #base?: string
  get base(): string | undefined { return this.#base }
  set base(value: string | undefined) {
    this.#base = value
    this.#controller.setBase(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineNativeSelect()
    defineSpinner()
    defineCodeBlock()
    defineJsonViewer()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "api-explorer")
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
    n7.setAttribute('data-slot', "api-explorer-bar")
    const n8 = document.createElement('us-native-select') as any
    n8.addEventListener('valuechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.pick($event.value) })
    n7.append(n8)
    const n9 = document.createElement('button')
    n9.setAttribute('type', "button")
    n9.setAttribute('data-slot', "button")
    n9.setAttribute('data-variant', "solid")
    n9.addEventListener('click', () => controller.send())
    const n10 = document.createComment('if')
    const n10show = toggle(n10, () => {
      const n11 = document.createElement('us-spinner') as any
      n11.size = "sm"
      n11.label = "Sending"
      return { nodes: [n11], update: () => {
      } }
    }, undefined)
    n9.append(n10)
    const n12 = document.createTextNode("Send")
    n9.append(n12)
    n7.append(n9)
    const n13 = document.createElement('span')
    n13.setAttribute('data-slot', "block-note")
    n13.setAttribute('aria-live', "polite")
    const n14 = document.createTextNode('')
    n13.append(n14)
    n7.append(n13)
    n0.append(n7)
    const n15 = document.createElement('div')
    n15.setAttribute('data-slot', "api-explorer-grid")
    const n16 = document.createElement('us-code-block') as any
    n16.filename = "request.sh"
    n15.append(n16)
    const n17 = document.createComment('if')
    const n17show = toggle(n17, () => {
      const n18 = document.createElement('us-json-viewer') as any
      n18.label = "response"
      return { nodes: [n18], update: () => {
        if (n18.data !== (state.response)) n18.data = state.response
        if (n18.expand !== (2)) n18.expand = 2
      } }
    }, () => {
      const n19 = document.createElement('p')
      n19.setAttribute('data-slot', "api-explorer-empty")
      const n20 = document.createTextNode('')
      n19.append(n20)
      const n21 = document.createTextNode(" — press Send to see the response.")
      n19.append(n21)
      return { nodes: [n19], update: () => {
        n20.data = text(state.label)
      } }
    })
    n15.append(n17)
    n0.append(n15)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n8.options !== (state.options)) n8.options = state.options
      if (n8.value !== (state.id)) n8.value = state.id
      n9.toggleAttribute('disabled', Boolean(state.loading))
      n10show(Boolean(state.loading))
      n14.data = text(state.status)
      if (n16.code !== (state.code)) n16.code = state.code
      n17show(Boolean(state.sent))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'api-explorer', controller: controller, agent: {'actions':{'pick':'Choose an endpoint: pass its id.','send':'Send the request for the chosen endpoint and show the response.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineApiExplorer(tag = 'us-api-explorer') {
  if (!customElements.get(tag)) customElements.define(tag, ApiExplorerElement)
}
