// Generated from registry/dashboard-deploys/dashboard-deploys.spec.mjs: edit the spec, then run `pnpm generate`.
// Deploys: run the pipeline, see the commits going out, and watch the result land in the build log.
// <us-dashboard-deploys>: set `heading`, `subheading`, `stages`, `commits`, `lines`, `branch` as properties, listen for "finish" (the event's detail).
import { createDashboardDeploys, type Stage, type Commit, type LogLine } from '@uispace/core/blocks/dashboard-deploys'
import { attr, text, toggle } from '@uispace/web/render'
import { defineDeployPipeline } from './deploy-pipeline'
import { defineCommitList } from './commit-list'
import { defineLogViewer } from './log-viewer'

export class DashboardDeploysElement extends HTMLElement {

  #controller = createDashboardDeploys({
    heading: undefined,
    subheading: undefined,
    stages: [] as Stage[],
    commits: [] as Commit[],
    lines: [] as LogLine[],
    branch: undefined,
    onFinish: (detail) => this.dispatchEvent(new CustomEvent('finish', { detail })),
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

  #stages: Stage[] = [] as Stage[]
  get stages(): Stage[] { return this.#stages }
  set stages(value: Stage[]) {
    this.#stages = value
    this.#controller.setStages(value)
  }

  #commits: Commit[] = [] as Commit[]
  get commits(): Commit[] { return this.#commits }
  set commits(value: Commit[]) {
    this.#commits = value
    this.#controller.setCommits(value)
  }

  #lines: LogLine[] = [] as LogLine[]
  get lines(): LogLine[] { return this.#lines }
  set lines(value: LogLine[]) {
    this.#lines = value
    this.#controller.setLines(value)
  }

  #branch?: string
  get branch(): string | undefined { return this.#branch }
  set branch(value: string | undefined) {
    this.#branch = value
    this.#controller.setBranch(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineDeployPipeline()
    defineCommitList()
    defineLogViewer()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "dashboard-deploys")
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
    const n7 = document.createElement('p')
    n7.setAttribute('data-slot', "block-note")
    n7.setAttribute('data-bar', "")
    n7.setAttribute('aria-live', "polite")
    const n8 = document.createTextNode('')
    n7.append(n8)
    n0.append(n7)
    const n9 = document.createElement('div')
    n9.setAttribute('data-slot', "dashboard-deploys-grid")
    const n10 = document.createElement('us-deploy-pipeline') as any
    n10.addEventListener('finish', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.finish($event.ok, $event.stage) })
    n9.append(n10)
    const n11 = document.createElement('us-commit-list') as any
    n9.append(n11)
    const n12 = document.createElement('us-log-viewer') as any
    n12.heading = "production"
    n9.append(n12)
    n0.append(n9)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      attr(n7, 'data-tone', state.result)
      n8.data = text(state.resultText)
      if (n10.stages !== (state.stages)) n10.stages = state.stages
      if (n11.commits !== (state.commits)) n11.commits = state.commits
      if (n11.branch !== (state.branch)) n11.branch = state.branch
      if (n12.lines !== (state.lines)) n12.lines = state.lines
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-deploys', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDashboardDeploys(tag = 'us-dashboard-deploys') {
  if (!customElements.get(tag)) customElements.define(tag, DashboardDeploysElement)
}
