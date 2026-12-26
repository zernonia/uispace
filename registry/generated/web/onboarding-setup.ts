// Generated from registry/onboarding-setup/onboarding-setup.spec.mjs: edit the spec, then run `pnpm generate`.
// Onboarding: a ring of how far setup has got and what comes next, beside the checklist.
// <us-onboarding-setup>: set `heading`, `subheading`, `tasks`, `listHeading` as properties, listen for "complete" (the event's detail).
import { createOnboardingSetup, type OnboardingTask } from '@uispace/core/blocks/onboarding-setup'
import { attr, text, toggle } from '@uispace/web/render'
import { defineProgressRing } from './progress-ring'
import { defineOnboardingChecklist } from './onboarding-checklist'

export class OnboardingSetupElement extends HTMLElement {

  #controller = createOnboardingSetup({
    heading: undefined,
    subheading: undefined,
    tasks: [] as OnboardingTask[],
    listHeading: undefined,
    onComplete: (detail) => this.dispatchEvent(new CustomEvent('complete', { detail })),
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

  #tasks: OnboardingTask[] = [] as OnboardingTask[]
  get tasks(): OnboardingTask[] { return this.#tasks }
  set tasks(value: OnboardingTask[]) {
    this.#tasks = value
    this.#controller.setTasks(value)
  }

  #listHeading?: string
  get listHeading(): string | undefined { return this.#listHeading }
  set listHeading(value: string | undefined) {
    this.#listHeading = value
    this.#controller.setListHeading(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineProgressRing()
    defineOnboardingChecklist()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "onboarding-setup")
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
    n7.setAttribute('data-slot', "onboarding-setup-grid")
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "onboarding-setup-progress")
    const n9 = document.createElement('us-progress-ring') as any
    n8.append(n9)
    const n10 = document.createElement('b')
    n10.setAttribute('aria-live', "polite")
    const n11 = document.createTextNode('')
    n10.append(n11)
    n8.append(n10)
    const n12 = document.createElement('small')
    const n13 = document.createTextNode('')
    n12.append(n13)
    n8.append(n12)
    n7.append(n8)
    const n14 = document.createElement('us-onboarding-checklist') as any
    n14.addEventListener('complete', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.complete($event.id) })
    n7.append(n14)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      attr(n7, 'data-complete', state.complete ? '' : undefined)
      if (n9.value !== (state.percent)) n9.value = state.percent
      n11.data = text(state.progressText)
      n13.data = text(state.nextText)
      if (n14.tasks !== (state.tasks)) n14.tasks = state.tasks
      if (n14.heading !== (state.listHeading)) n14.heading = state.listHeading
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'onboarding-setup', controller: controller, agent: {'actions':{'complete':'Mark a setup step done: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineOnboardingSetup(tag = 'us-onboarding-setup') {
  if (!customElements.get(tag)) customElements.define(tag, OnboardingSetupElement)
}
