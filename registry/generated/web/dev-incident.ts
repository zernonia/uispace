// Generated from registry/dev-incident/dev-incident.spec.mjs: edit the spec, then run `pnpm generate`.
// An incident in progress: status and stage, responders, and a timeline; Post update moves it on until it is resolved.
// <us-dev-incident>: set `heading`, `subheading`, `title`, `steps`, `current`, `lines`, `responders`, `updates` as properties, listen for "resolve" (the event's detail).
import { createDevIncident, type Step, type LogLine, type Avatar } from '@uispace/core/blocks/dev-incident'
import { attr, text, toggle } from '@uispace/web/render'
import { defineStatus } from './status'
import { defineAvatarStack } from './avatar-stack'
import { defineSteps } from './steps'
import { defineLogViewer } from './log-viewer'

export class DevIncidentElement extends HTMLElement {

  #controller = createDevIncident({
    heading: undefined,
    subheading: undefined,
    title: undefined as unknown as string,
    steps: [] as Step[],
    current: undefined,
    lines: [] as LogLine[],
    responders: [] as Avatar[],
    updates: undefined,
    onResolve: (detail) => this.dispatchEvent(new CustomEvent('resolve', { detail })),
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

  #title: string = undefined as unknown as string
  get title(): string { return this.#title }
  set title(value: string) {
    this.#title = value
    this.#controller.setTitle(value)
  }

  #steps: Step[] = [] as Step[]
  get steps(): Step[] { return this.#steps }
  set steps(value: Step[]) {
    this.#steps = value
    this.#controller.setSteps(value)
  }

  #current?: number
  get current(): number | undefined { return this.#current }
  set current(value: number | undefined) {
    this.#current = value
    this.#controller.setCurrent(value)
  }

  #lines: LogLine[] = [] as LogLine[]
  get lines(): LogLine[] { return this.#lines }
  set lines(value: LogLine[]) {
    this.#lines = value
    this.#controller.setLines(value)
  }

  #responders: Avatar[] = [] as Avatar[]
  get responders(): Avatar[] { return this.#responders }
  set responders(value: Avatar[]) {
    this.#responders = value
    this.#controller.setResponders(value)
  }

  #updates?: string[]
  get updates(): string[] | undefined { return this.#updates }
  set updates(value: string[] | undefined) {
    this.#updates = value
    this.#controller.setUpdates(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineStatus()
    defineAvatarStack()
    defineSteps()
    defineLogViewer()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "dev-incident")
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
    n7.setAttribute('data-slot', "dev-incident-head")
    const n8 = document.createElement('div')
    const n9 = document.createElement('h3')
    const n10 = document.createTextNode('')
    n9.append(n10)
    n8.append(n9)
    const n11 = document.createElement('us-status') as any
    n8.append(n11)
    n7.append(n8)
    const n12 = document.createElement('us-avatar-stack') as any
    n7.append(n12)
    n0.append(n7)
    const n13 = document.createElement('us-steps') as any
    n0.append(n13)
    const n14 = document.createElement('div')
    n14.setAttribute('data-slot', "block-actions")
    const n15 = document.createElement('small')
    const n16 = document.createTextNode("Timeline")
    n15.append(n16)
    n14.append(n15)
    const n17 = document.createElement('button')
    n17.setAttribute('type', "button")
    n17.setAttribute('data-slot', "button")
    n17.addEventListener('click', () => controller.next())
    const n18 = document.createTextNode('')
    n17.append(n18)
    n14.append(n17)
    n0.append(n14)
    const n19 = document.createElement('us-log-viewer') as any
    n19.heading = "incident"
    n0.append(n19)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n10.data = text(state.title)
      if (n11.status !== (state.status)) n11.status = state.status
      if (n11.label !== (state.statusLabel)) n11.label = state.statusLabel
      if (n12.items !== (state.responders)) n12.items = state.responders
      if (n12.max !== (4)) n12.max = 4
      if (n13.items !== (state.steps)) n13.items = state.steps
      if (n13.current !== (state.current)) n13.current = state.current
      n17.toggleAttribute('disabled', Boolean(state.resolved))
      n18.data = text(state.nextLabel)
      if (n19.lines !== (state.lines)) n19.lines = state.lines
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'dev-incident', controller: controller, agent: {'actions':{'next':'Post the next update, moving the incident on a stage.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDevIncident(tag = 'us-dev-incident') {
  if (!customElements.get(tag)) customElements.define(tag, DevIncidentElement)
}
