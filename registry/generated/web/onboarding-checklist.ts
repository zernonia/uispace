// Generated from registry/onboarding-checklist/onboarding-checklist.spec.mjs: edit the spec, then run `pnpm generate`.
// An onboarding checklist: a ring fills as steps are done, the open step shows its detail and action, and finishing everything swaps in a well-done note.
// <us-onboarding-checklist>: set `tasks`, `heading` as properties, listen for "complete" (the event's detail).
import { createOnboardingChecklist, type OnboardingTask } from '@uispace/core/onboarding-checklist'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class OnboardingChecklistElement extends HTMLElement {

  #controller = createOnboardingChecklist({
    tasks: [] as OnboardingTask[],
    heading: undefined,
    onComplete: (detail) => this.dispatchEvent(new CustomEvent('complete', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #tasks: OnboardingTask[] = [] as OnboardingTask[]
  get tasks(): OnboardingTask[] { return this.#tasks }
  set tasks(value: OnboardingTask[]) {
    this.#tasks = value
    this.#controller.setTasks(value)
  }

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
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
    n0.setAttribute('data-slot', "onboarding-checklist")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "onboarding-checklist-head")
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "onboarding-checklist-ring")
    n2.setAttribute('aria-hidden', "true")
    n1.append(n2)
    const n3 = document.createElement('div')
    const n4 = document.createElement('h3')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n3.append(n4)
    const n6 = document.createElement('small')
    const n7 = document.createTextNode('')
    n6.append(n7)
    const n8 = document.createTextNode(" done")
    n6.append(n8)
    n3.append(n6)
    n1.append(n3)
    n0.append(n1)
    const n9 = document.createComment('if')
    const n9show = toggle(n9, () => {
      const n10 = document.createElement('div')
      n10.setAttribute('data-slot', "onboarding-checklist-done")
      const n11 = document.createElement('b')
      const n12 = document.createTextNode("You’re all set")
      n11.append(n12)
      n10.append(n11)
      const n13 = document.createElement('p')
      const n14 = document.createTextNode("Everything is in place. Time to build something.")
      n13.append(n14)
      n10.append(n13)
      const n15 = document.createElement('button')
      n15.setAttribute('type', "button")
      n15.setAttribute('data-slot', "button")
      n15.setAttribute('data-variant', "ghost")
      n15.addEventListener('click', () => controller.reset())
      const n16 = document.createTextNode("Start over")
      n15.append(n16)
      n10.append(n15)
      return { nodes: [n10], update: () => {
      } }
    }, () => {
      const n17 = document.createElement('ol')
      n17.setAttribute('data-slot', "onboarding-checklist-tasks")
      const n18 = document.createComment('each')
      const n18list = keyed(n18, (t: any) => t.id, (t: any) => {
        const n19 = document.createElement('li')
        n19.setAttribute('data-slot', "onboarding-checklist-task")
        const n20 = document.createElement('button')
        n20.setAttribute('type', "button")
        n20.setAttribute('data-slot', "onboarding-checklist-title")
        n20.addEventListener('click', () => controller.choose(t.id))
        const n21 = document.createElement('span')
        n21.setAttribute('data-slot', "onboarding-checklist-check")
        n21.setAttribute('aria-hidden', "true")
        n20.append(n21)
        const n22 = document.createTextNode('')
        n20.append(n22)
        n19.append(n20)
        const n23 = document.createComment('if')
        const n23show = toggle(n23, () => {
          const n24 = document.createElement('div')
          n24.setAttribute('data-slot', "onboarding-checklist-detail")
          const n25 = document.createElement('p')
          const n26 = document.createTextNode('')
          n25.append(n26)
          n24.append(n25)
          const n27 = document.createElement('button')
          n27.setAttribute('type', "button")
          n27.setAttribute('data-slot', "button")
          n27.setAttribute('data-variant', "solid")
          n27.setAttribute('data-size', "sm")
          n27.addEventListener('click', () => controller.complete(t.id))
          const n28 = document.createTextNode('')
          n27.append(n28)
          n24.append(n27)
          return { nodes: [n24], update: () => {
            n26.data = text(t.text)
            n28.data = text(t.action)
          } }
        }, undefined)
        n19.append(n23)
        const update = (next: any) => {
          t = next
          attr(n19, 'data-done', t.done ? '' : undefined)
          attr(n19, 'data-open', t.open ? '' : undefined)
          n19.style.setProperty('--i', text(t.i))
          attr(n20, 'aria-expanded', t.open ? 'true' : 'false')
          n20.toggleAttribute('disabled', Boolean(t.done))
          n22.data = text(t.title)
          n23show(Boolean(t.open))
        }
        update(t)
        return { node: n19, update }
      })
      n17.append(n18)
      return { nodes: [n17], update: () => {
        n18list(state.tasks)
      } }
    })
    n0.append(n9)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-finished', state.finished ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n2.style.setProperty('--pct', text(state.pct))
      n5.data = text(state.heading)
      n7.data = text(state.count)
      n9show(Boolean(state.finished))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'onboarding-checklist', controller: controller, agent: {'actions':{'choose':'Open a step by its id, to show its detail.','complete':'Mark a step done by its id.','reset':'Mark every step not done.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineOnboardingChecklist(tag = 'us-onboarding-checklist') {
  if (!customElements.get(tag)) customElements.define(tag, OnboardingChecklistElement)
}
