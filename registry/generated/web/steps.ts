// Generated from registry/steps/steps.spec.mjs: edit the spec, then run `pnpm generate`.
// Numbered steps; the line fills toward the current one and finished steps pop a check.
// <us-steps>: set `items`, `current` as properties, listen for  (the event's detail).
import { createSteps, type Step } from '@uispace/core/steps'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class StepsElement extends HTMLElement {

  #given?: Node[]
  #controller = createSteps({
    items: [] as Step[],
    current: undefined,
  })
  #unsubscribe?: () => void

  #items: Step[] = [] as Step[]
  get items(): Step[] { return this.#items }
  set items(value: Step[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #current?: number
  get current(): number | undefined { return this.#current }
  set current(value: number | undefined) {
    this.#current = value
    this.#controller.setCurrent(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('ol')
    n0.setAttribute('data-slot', "steps")
    root = n0
    const n1 = document.createElement('span')
    n1.setAttribute('data-slot', "steps-line")
    n1.setAttribute('aria-hidden', "true")
    n0.append(n1)
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (step: any) => step.id, (step: any) => {
      const n3 = document.createElement('li')
      n3.setAttribute('data-slot', "steps-item")
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "steps-dot")
      const n5 = document.createTextNode('')
      n4.append(n5)
      n3.append(n4)
      const n6 = document.createElement('span')
      n6.setAttribute('data-slot', "steps-label")
      const n7 = document.createTextNode('')
      n6.append(n7)
      n3.append(n6)
      const update = (next: any) => {
        step = next
        attr(n3, 'data-status', step.status)
        attr(n3, 'aria-current', step.status === 'current' ? 'step' : undefined)
        n5.data = text(step.number)
        n7.data = text(step.label)
      }
      update(step)
      return { node: n3, update }
    })
    n0.append(n2)
    const update = () => {
      state = controller.getState()
      n2list(state.steps)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'steps', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineSteps(tag = 'us-steps') {
  if (!customElements.get(tag)) customElements.define(tag, StepsElement)
}
