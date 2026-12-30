// Generated from registry/dev-review/dev-review.spec.mjs: edit the spec, then run `pnpm generate`.
// A code review: the diff, the commits in the change, and Approve or Request changes.
// <us-dev-review>: set `heading`, `subheading`, `original`, `changed`, `file`, `commits` as properties, listen for "review" (the event's detail).
import { createDevReview, type Commit } from '@uispace/core/blocks/dev-review'
import { attr, text, toggle } from '@uispace/web/render'
import { defineDiffViewer } from './diff-viewer'
import { defineCommitList } from './commit-list'

export class DevReviewElement extends HTMLElement {

  #controller = createDevReview({
    heading: undefined,
    subheading: undefined,
    original: undefined as unknown as string,
    changed: undefined as unknown as string,
    file: undefined,
    commits: [] as Commit[],
    onReview: (detail) => this.dispatchEvent(new CustomEvent('review', { detail })),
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

  #original: string = undefined as unknown as string
  get original(): string { return this.#original }
  set original(value: string) {
    this.#original = value
    this.#controller.setOriginal(value)
  }

  #changed: string = undefined as unknown as string
  get changed(): string { return this.#changed }
  set changed(value: string) {
    this.#changed = value
    this.#controller.setChanged(value)
  }

  #file?: string
  get file(): string | undefined { return this.#file }
  set file(value: string | undefined) {
    this.#file = value
    this.#controller.setFile(value)
  }

  #commits: Commit[] = [] as Commit[]
  get commits(): Commit[] { return this.#commits }
  set commits(value: Commit[]) {
    this.#commits = value
    this.#controller.setCommits(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineDiffViewer()
    defineCommitList()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "dev-review")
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
    n7.setAttribute('data-slot', "dev-review-bar")
    const n8 = document.createElement('p')
    n8.setAttribute('aria-live', "polite")
    const n9 = document.createTextNode('')
    n8.append(n9)
    n7.append(n8)
    const n10 = document.createElement('div')
    n10.setAttribute('data-slot', "block-actions")
    const n11 = document.createElement('button')
    n11.setAttribute('type', "button")
    n11.setAttribute('data-slot', "button")
    n11.setAttribute('data-variant', "outline")
    n11.setAttribute('data-agent-confirm', "Give a verdict on the change.")
    n11.addEventListener('click', () => controller.review('changes'))
    const n12 = document.createTextNode("Request changes")
    n11.append(n12)
    n10.append(n11)
    const n13 = document.createElement('button')
    n13.setAttribute('type', "button")
    n13.setAttribute('data-slot', "button")
    n13.setAttribute('data-agent-confirm', "Give a verdict on the change.")
    n13.addEventListener('click', () => controller.review('approved'))
    const n14 = document.createTextNode("Approve")
    n13.append(n14)
    n10.append(n13)
    n7.append(n10)
    n0.append(n7)
    const n15 = document.createElement('div')
    n15.setAttribute('data-slot', "dev-review-grid")
    const n16 = document.createElement('us-diff-viewer') as any
    n15.append(n16)
    const n17 = document.createElement('us-commit-list') as any
    n15.append(n17)
    n0.append(n15)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      attr(n7, 'data-verdict', state.verdict)
      n9.data = text(state.verdictText)
      attr(n11, 'aria-pressed', state.changes ? 'true' : 'false')
      attr(n13, 'aria-pressed', state.approved ? 'true' : 'false')
      if (n16.original !== (state.original)) n16.original = state.original
      if (n16.changed !== (state.changed)) n16.changed = state.changed
      if (n16.file !== (state.file)) n16.file = state.file
      if (n17.commits !== (state.commits)) n17.commits = state.commits
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'dev-review', controller: controller, agent: {'actions':{'review':'Give a verdict on the change: pass \'approved\' or \'changes\'.'},'confirm':{'review':'Give a verdict on the change.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDevReview(tag = 'us-dev-review') {
  if (!customElements.get(tag)) customElements.define(tag, DevReviewElement)
}
