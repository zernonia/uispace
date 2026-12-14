// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The tour as parts: holds the steps (`steps`, each with a `target` selector inside it) and reports `finish`. Its children are your interface, with a Start and a Popup among them.
// <us-tour-root>: set `steps` as properties, listen for "finish" (the event's detail); children fill the content.
import { createTour, type TourStep } from '@uispace/core/tour'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class TourRootElement extends HTMLElement {

  #given?: Node[]
  #controller = createTour({
    steps: [] as TourStep[],
    onFinish: (detail) => this.dispatchEvent(new CustomEvent('finish', { detail })),
  })
  #unsubscribe?: () => void

  /** Shared with the parts inside. */
  get controller() { return this.#controller }

  #steps: TourStep[] = [] as TourStep[]
  get steps(): TourStep[] { return this.#steps }
  set steps(value: TourStep[]) {
    this.#steps = value
    this.#controller.setSteps(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "tour")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "tour-stage")
    const n2 = document.createElement('span')
    n2.style.display = 'contents'
    const n2given = slotted(given, 'default')
    const n2render = n2given.length ? () => n2given : undefined
    const n2fallback = n2render ? undefined : (() => {

      n2.append()
      return () => {
      }
    })()
    if (n2render) n2.append(...[n2render()].flat())
    n1.append(n2)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-open', state.open ? '' : undefined)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    // Once the parts inside have connected and drawn themselves.
    Reflect.set(root, Symbol.for('uispace'), { name: 'tour', controller: controller, agent: {'actions':{'start':'Start the tour.','next':'Go to the next stop.','back':'Go back a stop.','finish':'Finish the tour.','close':'Close the tour where it is.'}} })
    queueMicrotask(() => controller.mount(root))
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineTourRoot(tag = 'us-tour-root') {
  if (!customElements.get(tag)) customElements.define(tag, TourRootElement)
}
