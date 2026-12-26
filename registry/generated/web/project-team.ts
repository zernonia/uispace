// Generated from registry/project-team/project-team.spec.mjs: edit the spec, then run `pnpm generate`.
// A project and its people: hover the work for a preview and the faces for who they are.
// <us-project-team>: set `heading`, `subheading`, `projects`, `people`, `note` as properties, listen for  (the event's detail).
import { createProjectTeam, type PreviewItem, type TooltipPerson } from '@uispace/core/blocks/project-team'
import { attr, text, toggle } from '@uispace/web/render'
import { defineHoverPreview } from './hover-preview'
import { defineAnimatedTooltip } from './animated-tooltip'

export class ProjectTeamElement extends HTMLElement {

  #controller = createProjectTeam({
    heading: undefined,
    subheading: undefined,
    projects: [] as PreviewItem[],
    people: [] as TooltipPerson[],
    note: undefined,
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

  #projects: PreviewItem[] = [] as PreviewItem[]
  get projects(): PreviewItem[] { return this.#projects }
  set projects(value: PreviewItem[]) {
    this.#projects = value
    this.#controller.setProjects(value)
  }

  #people: TooltipPerson[] = [] as TooltipPerson[]
  get people(): TooltipPerson[] { return this.#people }
  set people(value: TooltipPerson[]) {
    this.#people = value
    this.#controller.setPeople(value)
  }

  #note?: string
  get note(): string | undefined { return this.#note }
  set note(value: string | undefined) {
    this.#note = value
    this.#controller.setNote(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineHoverPreview()
    defineAnimatedTooltip()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "project-team")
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
    n7.setAttribute('data-slot', "project-team-grid")
    const n8 = document.createElement('article')
    n8.setAttribute('data-slot', "block-panel")
    n8.setAttribute('data-panel', "work")
    const n9 = document.createElement('header')
    n9.setAttribute('data-slot', "block-panel-head")
    const n10 = document.createElement('h3')
    const n11 = document.createTextNode("Selected work")
    n10.append(n11)
    n9.append(n10)
    n8.append(n9)
    const n12 = document.createElement('us-hover-preview') as any
    n8.append(n12)
    n7.append(n8)
    const n13 = document.createElement('div')
    n13.setAttribute('data-slot', "project-team-people")
    const n14 = document.createElement('small')
    const n15 = document.createTextNode('')
    n14.append(n15)
    n13.append(n14)
    const n16 = document.createElement('us-animated-tooltip') as any
    n13.append(n16)
    const n17 = document.createElement('p')
    const n18 = document.createTextNode('')
    n17.append(n18)
    n13.append(n17)
    n7.append(n13)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n12.items !== (state.projects)) n12.items = state.projects
      n15.data = text(state.count)
      if (n16.items !== (state.people)) n16.items = state.people
      n18.data = text(state.note)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'project-team', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineProjectTeam(tag = 'us-project-team') {
  if (!customElements.get(tag)) customElements.define(tag, ProjectTeamElement)
}
