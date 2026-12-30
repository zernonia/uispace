// Generated from registry/deploy-pipeline/deploy-pipeline.spec.mjs: edit the spec, then run `pnpm generate`.
// A deploy pipeline whose stages run one after another, each with a spinner and a clock and the connector filling as it finishes; a failed stage can be retried.
// <us-deploy-pipeline>: set `stages`, `speed` as properties, listen for "finish" (the event's detail).
import { createDeployPipeline, type Stage } from '@uispace/core/deploy-pipeline'
import { attr, keyed, text } from '@uispace/web/render'

export class DeployPipelineElement extends HTMLElement {

  #controller = createDeployPipeline({
    stages: [] as Stage[],
    speed: undefined,
    onFinish: (detail) => this.dispatchEvent(new CustomEvent('finish', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #stages: Stage[] = [] as Stage[]
  get stages(): Stage[] { return this.#stages }
  set stages(value: Stage[]) {
    this.#stages = value
    this.#controller.setStages(value)
  }

  #speed?: number
  get speed(): number | undefined { return this.#speed }
  set speed(value: number | undefined) {
    this.#speed = value
    this.#controller.setSpeed(value)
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
    n0.setAttribute('data-slot', "deploy-pipeline")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "deploy-pipeline-head")
    const n2 = document.createElement('p')
    n2.setAttribute('aria-live', "polite")
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('button')
    n4.setAttribute('type', "button")
    n4.setAttribute('data-slot', "button")
    n4.setAttribute('data-variant', "solid")
    n4.setAttribute('data-size', "sm")
    n4.setAttribute('data-agent-confirm', "Run the deploy pipeline.")
    n4.addEventListener('click', () => controller.deploy())
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    n0.append(n1)
    const n6 = document.createElement('ol')
    n6.setAttribute('data-slot', "deploy-pipeline-stages")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (s: any) => s.id, (s: any) => {
      const n8 = document.createElement('li')
      n8.setAttribute('data-slot', "deploy-pipeline-stage")
      const n9 = document.createElement('span')
      n9.setAttribute('data-slot', "deploy-pipeline-dot")
      n9.setAttribute('aria-hidden', "true")
      n8.append(n9)
      const n10 = document.createElement('b')
      const n11 = document.createTextNode('')
      n10.append(n11)
      n8.append(n10)
      const n12 = document.createElement('small')
      const n13 = document.createTextNode('')
      n12.append(n13)
      n8.append(n12)
      const update = (next: any) => {
        s = next
        attr(n8, 'data-status', s.status)
        attr(n8, 'aria-label', s.label)
        n8.style.setProperty('--i', text(s.i))
        n11.data = text(s.name)
        n13.data = text(s.time)
      }
      update(s)
      return { node: n8, update }
    })
    n6.append(n7)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-running', state.running ? '' : undefined)
      attr(n0, 'data-failed', state.failed ? '' : undefined)
      attr(n0, 'data-done', state.done ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.summary)
      n4.toggleAttribute('disabled', Boolean(state.running))
      n5.data = text(state.action)
      n7list(state.stages)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'deploy-pipeline', controller: controller, agent: {'actions':{'deploy':'Run the deploy pipeline.'},'confirm':{'deploy':'Run the deploy pipeline.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDeployPipeline(tag = 'us-deploy-pipeline') {
  if (!customElements.get(tag)) customElements.define(tag, DeployPipelineElement)
}
