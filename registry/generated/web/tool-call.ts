// Generated from registry/tool-call/tool-call.spec.mjs: edit the spec, then run `pnpm generate`.
// What an agent wants to run, with its inputs, and a clear Allow or Deny. Once it runs it folds to one line you can open for the result.
// <us-tool-call>: set `name`, `status`, `summary`, `input`, `output`, `duration`, `allowAlways` as properties, listen for "approve", "deny" (the event's detail).
import { createToolCall, type ToolCallStatus } from '@uispace/core/tool-call'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class ToolCallElement extends HTMLElement {

  #controller = createToolCall({
    name: undefined as unknown as string,
    status: undefined as unknown as ToolCallStatus,
    summary: undefined,
    input: undefined,
    output: undefined,
    duration: undefined,
    allowAlways: undefined,
    onApprove: (detail) => this.dispatchEvent(new CustomEvent('approve', { detail })),
    onDeny: (detail) => this.dispatchEvent(new CustomEvent('deny', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #name: string = undefined as unknown as string
  get name(): string { return this.#name }
  set name(value: string) {
    this.#name = value
    this.#controller.setName(value)
  }

  #status: ToolCallStatus = undefined as unknown as ToolCallStatus
  get status(): ToolCallStatus { return this.#status }
  set status(value: ToolCallStatus) {
    this.#status = value
    this.#controller.setStatus(value)
  }

  #summary?: string
  get summary(): string | undefined { return this.#summary }
  set summary(value: string | undefined) {
    this.#summary = value
    this.#controller.setSummary(value)
  }

  #input?: Record<string, unknown>
  get input(): Record<string, unknown> | undefined { return this.#input }
  set input(value: Record<string, unknown> | undefined) {
    this.#input = value
    this.#controller.setInput(value)
  }

  #output?: string
  get output(): string | undefined { return this.#output }
  set output(value: string | undefined) {
    this.#output = value
    this.#controller.setOutput(value)
  }

  #duration?: number
  get duration(): number | undefined { return this.#duration }
  set duration(value: number | undefined) {
    this.#duration = value
    this.#controller.setDuration(value)
  }

  #allowAlways?: boolean
  get allowAlways(): boolean | undefined { return this.#allowAlways }
  set allowAlways(value: boolean | undefined) {
    this.#allowAlways = value
    this.#controller.setAllowAlways(value)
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
    n0.setAttribute('data-slot', "tool-call")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('button')
    n1.setAttribute('type', "button")
    n1.setAttribute('data-slot', "tool-call-head")
    n1.addEventListener('click', () => controller.toggle())
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "tool-call-mark")
    n2.setAttribute('aria-hidden', "true")
    n1.append(n2)
    const n3 = document.createElement('code')
    const n4 = document.createTextNode('')
    n3.append(n4)
    n1.append(n3)
    const n5 = document.createElement('span')
    n5.setAttribute('data-slot', "tool-call-word")
    const n6 = document.createTextNode('')
    n5.append(n6)
    n1.append(n5)
    const n7 = document.createComment('if')
    const n7show = toggle(n7, () => {
      const n8 = document.createElement('small')
      const n9 = document.createTextNode('')
      n8.append(n9)
      return { nodes: [n8], update: () => {
        n9.data = text(state.time)
      } }
    }, undefined)
    n1.append(n7)
    const n10 = document.createElement('i')
    n10.setAttribute('data-slot', "tool-call-caret")
    n10.setAttribute('aria-hidden', "true")
    n1.append(n10)
    n0.append(n1)
    const n11 = document.createElement('div')
    n11.setAttribute('data-slot', "tool-call-panel")
    const n12 = document.createElement('div')
    n12.setAttribute('data-slot', "tool-call-body")
    const n13 = document.createComment('if')
    const n13show = toggle(n13, () => {
      const n14 = document.createElement('p')
      const n15 = document.createTextNode('')
      n14.append(n15)
      return { nodes: [n14], update: () => {
        n15.data = text(state.summary)
      } }
    }, undefined)
    n12.append(n13)
    const n16 = document.createElement('dl')
    n16.setAttribute('data-slot', "tool-call-input")
    const n17 = document.createComment('each')
    const n17list = keyed(n17, (r: any) => r.key, (r: any) => {
      const n18 = document.createElement('div')
      const n19 = document.createElement('dt')
      const n20 = document.createTextNode('')
      n19.append(n20)
      n18.append(n19)
      const n21 = document.createElement('dd')
      const n22 = document.createTextNode('')
      n21.append(n22)
      n18.append(n21)
      const update = (next: any) => {
        r = next
        n20.data = text(r.key)
        n22.data = text(r.value)
      }
      update(r)
      return { node: n18, update }
    })
    n16.append(n17)
    n12.append(n16)
    const n23 = document.createComment('if')
    const n23show = toggle(n23, () => {
      const n24 = document.createElement('pre')
      n24.setAttribute('data-slot', "tool-call-output")
      n24.setAttribute('tabindex', "0")
      n24.setAttribute('aria-label', "Result")
      const n25 = document.createTextNode('')
      n24.append(n25)
      return { nodes: [n24], update: () => {
        n25.data = text(state.output)
      } }
    }, undefined)
    n12.append(n23)
    n11.append(n12)
    n0.append(n11)
    const n26 = document.createElement('div')
    n26.setAttribute('data-slot', "tool-call-ask")
    const n27 = document.createElement('div')
    const n28 = document.createElement('button')
    n28.setAttribute('type', "button")
    n28.setAttribute('data-slot', "tool-call-allow")
    n28.setAttribute('data-agent-confirm', "Let this tool run?")
    n28.addEventListener('click', () => controller.approve(false))
    const n29 = document.createTextNode("Allow once")
    n28.append(n29)
    n27.append(n28)
    const n30 = document.createComment('if')
    const n30show = toggle(n30, () => {
      const n31 = document.createElement('button')
      n31.setAttribute('type', "button")
      n31.setAttribute('data-slot', "tool-call-always")
      n31.setAttribute('data-agent-confirm', "Let this tool run?")
      n31.addEventListener('click', () => controller.approve(true))
      const n32 = document.createTextNode("Always allow")
      n31.append(n32)
      return { nodes: [n31], update: () => {
      } }
    }, undefined)
    n27.append(n30)
    const n33 = document.createElement('button')
    n33.setAttribute('type', "button")
    n33.setAttribute('data-slot', "tool-call-deny")
    n33.addEventListener('click', () => controller.deny())
    const n34 = document.createTextNode("Deny")
    n33.append(n34)
    n27.append(n33)
    n26.append(n27)
    n0.append(n26)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-status', state.status)
      attr(n0, 'data-open', state.open ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'aria-expanded', state.open ? 'true' : 'false')
      n4.data = text(state.name)
      n6.data = text(state.word)
      n7show(Boolean(state.time))
      n11.toggleAttribute('inert', Boolean(state.open ? undefined : true))
      n13show(Boolean(state.summary))
      n17list(state.rows)
      n23show(Boolean(state.output))
      attr(n26, 'data-show', state.ask ? '' : undefined)
      n26.toggleAttribute('inert', Boolean(state.ask ? undefined : true))
      n30show(Boolean(state.always))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'tool-call', controller: controller, agent: {'actions':{'toggle':'Open or fold the details.','approve':'Let the tool run.','deny':'Refuse to let it run.'},'confirm':{'approve':'Let this tool run?'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineToolCall(tag = 'us-tool-call') {
  if (!customElements.get(tag)) customElements.define(tag, ToolCallElement)
}
