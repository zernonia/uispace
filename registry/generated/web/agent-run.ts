// Generated from registry/agent-run/agent-run.spec.mjs: edit the spec, then run `pnpm generate`.
// An agent’s plan as it happens: steps tick off, sub-agents nest under the step that started them, and your next messages wait in a queue.
// <us-agent-run>: set `steps`, `heading`, `queue` as properties, listen for "stop", "unqueue" (the event's detail).
import { createAgentRun, type AgentStep, type AgentQueued } from '@uispace/core/agent-run'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class AgentRunElement extends HTMLElement {

  #controller = createAgentRun({
    steps: [] as AgentStep[],
    heading: undefined,
    queue: undefined,
    onStop: (detail) => this.dispatchEvent(new CustomEvent('stop', { detail })),
    onUnqueue: (detail) => this.dispatchEvent(new CustomEvent('unqueue', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #steps: AgentStep[] = [] as AgentStep[]
  get steps(): AgentStep[] { return this.#steps }
  set steps(value: AgentStep[]) {
    this.#steps = value
    this.#controller.setSteps(value)
  }

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #queue?: AgentQueued[]
  get queue(): AgentQueued[] | undefined { return this.#queue }
  set queue(value: AgentQueued[] | undefined) {
    this.#queue = value
    this.#controller.setQueue(value)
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
    n0.setAttribute('data-slot', "agent-run")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "agent-run-head")
    const n2 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n2.setAttribute('data-slot', "agent-run-ring")
    n2.setAttribute('viewBox', "0 0 20 20")
    n2.setAttribute('aria-hidden', "true")
    const n3 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
    n3.setAttribute('cx', "10")
    n3.setAttribute('cy', "10")
    n3.setAttribute('r', "7.5")
    n2.append(n3)
    const n4 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
    n4.setAttribute('cx', "10")
    n4.setAttribute('cy', "10")
    n4.setAttribute('r', "7.5")
    n4.setAttribute('pathLength', "1")
    n2.append(n4)
    n1.append(n2)
    const n5 = document.createElement('h3')
    const n6 = document.createTextNode('')
    n5.append(n6)
    n1.append(n5)
    const n7 = document.createElement('span')
    n7.setAttribute('data-slot', "agent-run-count")
    n7.setAttribute('aria-live', "polite")
    const n8 = document.createTextNode('')
    n7.append(n8)
    n1.append(n7)
    const n9 = document.createComment('if')
    const n9show = toggle(n9, () => {
      const n10 = document.createElement('button')
      n10.setAttribute('type', "button")
      n10.setAttribute('data-slot', "agent-run-stop")
      n10.setAttribute('data-agent-confirm', "Stop this run?")
      n10.addEventListener('click', () => controller.stop())
      const n11 = document.createTextNode("Stop")
      n10.append(n11)
      return { nodes: [n10], update: () => {
      } }
    }, undefined)
    n1.append(n9)
    n0.append(n1)
    const n12 = document.createElement('ol')
    n12.setAttribute('data-slot', "agent-run-steps")
    const n13 = document.createComment('each')
    const n13list = keyed(n13, (r: any) => r.id, (r: any) => {
      const n14 = document.createElement('li')
      n14.setAttribute('data-slot', "agent-run-step")
      const n15 = document.createElement('div')
      const n16 = document.createElement('span')
      n16.setAttribute('data-slot', "agent-run-mark")
      n16.setAttribute('aria-hidden', "true")
      n15.append(n16)
      const n17 = document.createElement('span')
      n17.setAttribute('data-slot', "agent-run-body")
      const n18 = document.createElement('b')
      const n19 = document.createTextNode('')
      n18.append(n19)
      n17.append(n18)
      const n20 = document.createElement('span')
      n20.setAttribute('data-slot', "sr-only")
      const n21 = document.createTextNode('')
      n20.append(n21)
      n17.append(n20)
      const n22 = document.createComment('if')
      const n22show = toggle(n22, () => {
        const n23 = document.createElement('small')
        const n24 = document.createTextNode('')
        n23.append(n24)
        return { nodes: [n23], update: () => {
          n24.data = text(r.detail)
        } }
      }, undefined)
      n17.append(n22)
      n15.append(n17)
      const n25 = document.createComment('if')
      const n25show = toggle(n25, () => {
        const n26 = document.createElement('button')
        n26.setAttribute('type', "button")
        n26.setAttribute('data-slot', "agent-run-fold")
        n26.addEventListener('click', () => controller.toggle(r.id))
        const n27 = document.createTextNode('')
        n26.append(n27)
        const n28 = document.createElement('span')
        n28.setAttribute('data-slot', "sr-only")
        const n29 = document.createTextNode(" steps inside")
        n28.append(n29)
        n26.append(n28)
        const n30 = document.createElement('i')
        n30.setAttribute('aria-hidden', "true")
        n26.append(n30)
        return { nodes: [n26], update: () => {
          attr(n26, 'aria-expanded', r.open ? 'true' : 'false')
          n27.data = text(r.count)
        } }
      }, undefined)
      n15.append(n25)
      const n31 = document.createComment('if')
      const n31show = toggle(n31, () => {
        const n32 = document.createElement('time')
        const n33 = document.createTextNode('')
        n32.append(n33)
        return { nodes: [n32], update: () => {
          n33.data = text(r.time)
        } }
      }, undefined)
      n15.append(n31)
      n14.append(n15)
      const update = (next: any) => {
        r = next
        attr(n14, 'data-status', r.status)
        attr(n14, 'data-shut', r.shut ? '' : undefined)
        n14.toggleAttribute('inert', Boolean(r.shut ? true : undefined))
        n14.style.setProperty('--depth', text(r.depth))
        n19.data = text(r.title)
        n21.data = text(r.word)
        n22show(Boolean(r.detail))
        n25show(Boolean(r.parent))
        n31show(Boolean(r.time))
      }
      update(r)
      return { node: n14, update }
    })
    n12.append(n13)
    n0.append(n12)
    const n34 = document.createComment('if')
    const n34show = toggle(n34, () => {
      const n35 = document.createElement('footer')
      n35.setAttribute('data-slot', "agent-run-queue")
      const n36 = document.createElement('small')
      const n37 = document.createTextNode('')
      n36.append(n37)
      n35.append(n36)
      const n38 = document.createElement('ul')
      const n39 = document.createComment('each')
      const n39list = keyed(n39, (q: any) => q.id, (q: any) => {
        const n40 = document.createElement('li')
        const n41 = document.createElement('span')
        const n42 = document.createTextNode('')
        n41.append(n42)
        n40.append(n41)
        const n43 = document.createElement('button')
        n43.setAttribute('type', "button")
        n43.setAttribute('aria-label', "Remove from the queue")
        n43.addEventListener('click', () => controller.unqueue(q.id))
        n40.append(n43)
        const update = (next: any) => {
          q = next
          n40.style.setProperty('--i', text(q.i))
          n42.data = text(q.text)
        }
        update(q)
        return { node: n40, update }
      })
      n38.append(n39)
      n35.append(n38)
      return { nodes: [n35], update: () => {
        n37.data = text(state.queued)
        n39list(state.queue)
      } }
    }, undefined)
    n0.append(n34)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-running', state.running ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n2.style.setProperty('--part', text(state.part))
      n6.data = text(state.heading)
      n8.data = text(state.summary)
      n9show(Boolean(state.running))
      n13list(state.rows)
      n34show(Boolean(state.queue.length))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'agent-run', controller: controller, agent: {'actions':{'toggle':'Show or fold the steps inside a step: pass its id.','stop':'Ask the run to stop.','unqueue':'Take a waiting message out of the queue: pass its id.'},'confirm':{'stop':'Stop this run?'},'live':['rows','part','summary','queue','queued']} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineAgentRun(tag = 'us-agent-run') {
  if (!customElements.get(tag)) customElements.define(tag, AgentRunElement)
}
