// Generated from registry/settings-developer/settings-developer.spec.mjs: edit the spec, then run `pnpm generate`.
// Developer settings: the API key (rotating it updates the example request), usage on the plan and a first request to copy.
// <us-settings-developer>: set `heading`, `subheading`, `apiKey`, `usage`, `endpoint`, `plan` as properties, listen for "rotate" (the event's detail).
import { createSettingsDeveloper, type Usage } from '@uispace/core/blocks/settings-developer'
import { attr, text, toggle } from '@uispace/web/render'
import { defineApiKey } from './api-key'
import { defineCodeBlock } from './code-block'
import { defineUsageMeter } from './usage-meter'

export class SettingsDeveloperElement extends HTMLElement {

  #controller = createSettingsDeveloper({
    heading: undefined,
    subheading: undefined,
    apiKey: undefined as unknown as string,
    usage: [] as Usage[],
    endpoint: undefined,
    plan: undefined,
    onRotate: (detail) => this.dispatchEvent(new CustomEvent('rotate', { detail })),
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

  #apiKey: string = undefined as unknown as string
  get apiKey(): string { return this.#apiKey }
  set apiKey(value: string) {
    this.#apiKey = value
    this.#controller.setApiKey(value)
  }

  #usage: Usage[] = [] as Usage[]
  get usage(): Usage[] { return this.#usage }
  set usage(value: Usage[]) {
    this.#usage = value
    this.#controller.setUsage(value)
  }

  #endpoint?: string
  get endpoint(): string | undefined { return this.#endpoint }
  set endpoint(value: string | undefined) {
    this.#endpoint = value
    this.#controller.setEndpoint(value)
  }

  #plan?: string
  get plan(): string | undefined { return this.#plan }
  set plan(value: string | undefined) {
    this.#plan = value
    this.#controller.setPlan(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineApiKey()
    defineCodeBlock()
    defineUsageMeter()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "settings-developer")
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
    n7.setAttribute('data-slot', "settings-developer-grid")
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "settings-developer-key")
    n8.setAttribute('data-agent-secret', "")
    const n9 = document.createElement('us-api-key') as any
    n9.name = "Production"
    n9.addEventListener('rotate', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.rotate($event.previous) })
    n8.append(n9)
    const n10 = document.createElement('us-code-block') as any
    n10.filename = "request.sh"
    n8.append(n10)
    n7.append(n8)
    const n11 = document.createElement('us-usage-meter') as any
    n7.append(n11)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n9.value !== (state.key)) n9.value = state.key
      if (n10.code !== (state.code)) n10.code = state.code
      if (n11.items !== (state.usage)) n11.items = state.usage
      if (n11.plan !== (state.plan)) n11.plan = state.plan
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-developer', controller: controller, agent: {'actions':[],'secret':['key','code']} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSettingsDeveloper(tag = 'us-settings-developer') {
  if (!customElements.get(tag)) customElements.define(tag, SettingsDeveloperElement)
}
