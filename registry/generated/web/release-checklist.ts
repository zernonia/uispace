// Generated from registry/release-checklist/release-checklist.spec.mjs: edit the spec, then run `pnpm generate`.
// A release checklist: tick the steps, and Release opens up once every one is done.
// <us-release-checklist>: set `heading`, `subheading`, `version`, `items`, `last` as properties, listen for "release" (the event's detail).
import { createReleaseChecklist, type Todo } from '@uispace/core/blocks/release-checklist'
import { attr, text, toggle } from '@uispace/web/render'
import { defineProgressRing } from './progress-ring'
import { defineRelativeTime } from './relative-time'
import { defineTodoCheck } from './todo-check'

export class ReleaseChecklistElement extends HTMLElement {

  #controller = createReleaseChecklist({
    heading: undefined,
    subheading: undefined,
    version: undefined as unknown as string,
    items: [] as Todo[],
    last: undefined,
    onRelease: (detail) => this.dispatchEvent(new CustomEvent('release', { detail })),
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

  #version: string = undefined as unknown as string
  get version(): string { return this.#version }
  set version(value: string) {
    this.#version = value
    this.#controller.setVersion(value)
  }

  #items: Todo[] = [] as Todo[]
  get items(): Todo[] { return this.#items }
  set items(value: Todo[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #last?: string
  get last(): string | undefined { return this.#last }
  set last(value: string | undefined) {
    this.#last = value
    this.#controller.setLast(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineProgressRing()
    defineRelativeTime()
    defineTodoCheck()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "release-checklist")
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
    n7.setAttribute('data-slot', "release-checklist-card")
    const n8 = document.createElement('header')
    const n9 = document.createElement('us-progress-ring') as any
    n8.append(n9)
    const n10 = document.createElement('div')
    const n11 = document.createElement('b')
    const n12 = document.createTextNode('')
    n11.append(n12)
    n10.append(n11)
    const n13 = document.createElement('small')
    const n14 = document.createTextNode('')
    n13.append(n14)
    n10.append(n13)
    n8.append(n10)
    const n15 = document.createElement('small')
    n15.setAttribute('data-slot', "release-checklist-last")
    const n16 = document.createTextNode('')
    n15.append(n16)
    const n17 = document.createTextNode(" ")
    n15.append(n17)
    const n18 = document.createElement('us-relative-time') as any
    n15.append(n18)
    n8.append(n15)
    n7.append(n8)
    const n19 = document.createElement('us-todo-check') as any
    n19.addEventListener('toggle', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.toggle($event.item.id, $event.done) })
    n7.append(n19)
    const n20 = document.createElement('button')
    n20.setAttribute('type', "button")
    n20.setAttribute('data-slot', "button")
    n20.setAttribute('data-variant', "solid")
    n20.setAttribute('data-agent-confirm', "Release.")
    n20.addEventListener('click', () => controller.release())
    const n21 = document.createTextNode('')
    n20.append(n21)
    n7.append(n20)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      attr(n7, 'data-released', state.released ? '' : undefined)
      if (n9.value !== (state.percent)) n9.value = state.percent
      n12.data = text(state.version)
      n14.data = text(state.doneText)
      n16.data = text(state.lastLabel)
      if (n18.date !== (state.last)) n18.date = state.last
      if (n19.items !== (state.items)) n19.items = state.items
      n20.toggleAttribute('disabled', Boolean(!state.ready))
      n21.data = text(state.buttonLabel)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'release-checklist', controller: controller, agent: {'actions':{'toggle':'Tick or untick a step: pass its id and true or false.','release':'Release. Every step must be ticked first.'},'confirm':{'release':'Release.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineReleaseChecklist(tag = 'us-release-checklist') {
  if (!customElements.get(tag)) customElements.define(tag, ReleaseChecklistElement)
}
