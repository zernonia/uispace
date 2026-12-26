// Generated from registry/ai-research/ai-research.spec.mjs: edit the spec, then run `pnpm generate`.
// Research with an assistant: ask, watch the reasoning stream, then read the answer and its sources.
// <us-ai-research>: set `heading`, `subheading`, `thought`, `answer`, `sources`, `placeholder`, `models` as properties, listen for "ask" (the event's detail).
import { createAiResearch, type Source, type PromptModel } from '@uispace/core/blocks/ai-research'
import { attr, text, toggle } from '@uispace/web/render'
import { definePromptInput } from './prompt-input'
import { defineReasoning } from './reasoning'
import { defineSources } from './sources'

export class AiResearchElement extends HTMLElement {

  #controller = createAiResearch({
    heading: undefined,
    subheading: undefined,
    thought: undefined as unknown as string,
    answer: undefined as unknown as string,
    sources: [] as Source[],
    placeholder: undefined,
    models: undefined,
    onAsk: (detail) => this.dispatchEvent(new CustomEvent('ask', { detail })),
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

  #thought: string = undefined as unknown as string
  get thought(): string { return this.#thought }
  set thought(value: string) {
    this.#thought = value
    this.#controller.setThought(value)
  }

  #answer: string = undefined as unknown as string
  get answer(): string { return this.#answer }
  set answer(value: string) {
    this.#answer = value
    this.#controller.setAnswer(value)
  }

  #sources: Source[] = [] as Source[]
  get sources(): Source[] { return this.#sources }
  set sources(value: Source[]) {
    this.#sources = value
    this.#controller.setSources(value)
  }

  #placeholder?: string
  get placeholder(): string | undefined { return this.#placeholder }
  set placeholder(value: string | undefined) {
    this.#placeholder = value
    this.#controller.setPlaceholder(value)
  }

  #models?: PromptModel[]
  get models(): PromptModel[] | undefined { return this.#models }
  set models(value: PromptModel[] | undefined) {
    this.#models = value
    this.#controller.setModels(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    definePromptInput()
    defineReasoning()
    defineSources()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "ai-research")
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
    n7.setAttribute('data-slot', "ai-research-body")
    const n8 = document.createElement('us-prompt-input') as any
    n8.addEventListener('send', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.ask($event.text) })
    n7.append(n8)
    const n9 = document.createComment('if')
    const n9show = toggle(n9, () => {
      const n10 = document.createElement('div')
      n10.setAttribute('data-slot', "ai-research-run")
      const n11 = document.createElement('p')
      n11.setAttribute('data-slot', "ai-research-question")
      const n12 = document.createTextNode('')
      n11.append(n12)
      n10.append(n11)
      const n13 = document.createElement('us-reasoning') as any
      n10.append(n13)
      const n14 = document.createComment('if')
      const n14show = toggle(n14, () => {
        const n15 = document.createElement('div')
        n15.setAttribute('data-slot', "ai-research-answer")
        n15.setAttribute('aria-live', "polite")
        const n16 = document.createElement('p')
        const n17 = document.createTextNode('')
        n16.append(n17)
        n15.append(n16)
        const n18 = document.createElement('us-sources') as any
        n15.append(n18)
        return { nodes: [n15], update: () => {
          n17.data = text(state.answer)
          if (n18.items !== (state.sources)) n18.items = state.sources
        } }
      }, undefined)
      n10.append(n14)
      return { nodes: [n10], update: () => {
        n12.data = text(state.question)
        if (n13.text !== (state.thought)) n13.text = state.thought
        if (n13.streaming !== (state.streaming)) n13.streaming = state.streaming
        n14show(Boolean(state.done))
      } }
    }, undefined)
    n7.append(n9)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n8.placeholder !== (state.placeholder)) n8.placeholder = state.placeholder
      if (n8.loading !== (state.streaming)) n8.loading = state.streaming
      if (n8.models !== (state.models)) n8.models = state.models
      n9show(Boolean(state.asked))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'ai-research', controller: controller, agent: {'actions':{'ask':'Ask a research question: pass the text. The reasoning streams, then the answer and its sources.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineAiResearch(tag = 'us-ai-research') {
  if (!customElements.get(tag)) customElements.define(tag, AiResearchElement)
}
