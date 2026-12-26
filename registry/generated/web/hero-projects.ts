// Generated from registry/hero-projects/hero-projects.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for a portfolio: a list of projects beside one large photo, which wipes to the project under the pointer or the arrow keys.
// <us-hero-projects>: set `heading`, `subheading`, `primary`, `note`, `projects`, `label` as properties, listen for "action", "view" (the event's detail).
import { createHeroProjects, type ProjectItem } from '@uispace/core/blocks/hero-projects'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/radio'

export class HeroProjectsElement extends HTMLElement {

  #controller = createHeroProjects({
    heading: undefined as unknown as string,
    subheading: undefined,
    primary: undefined,
    note: undefined,
    projects: [] as ProjectItem[],
    label: undefined,
    onAction: (detail) => this.dispatchEvent(new CustomEvent('action', { detail })),
    onView: (detail) => this.dispatchEvent(new CustomEvent('view', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading: string = undefined as unknown as string
  get heading(): string { return this.#heading }
  set heading(value: string) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #primary?: string
  get primary(): string | undefined { return this.#primary }
  set primary(value: string | undefined) {
    this.#primary = value
    this.#controller.setPrimary(value)
  }

  #note?: string
  get note(): string | undefined { return this.#note }
  set note(value: string | undefined) {
    this.#note = value
    this.#controller.setNote(value)
  }

  #projects: ProjectItem[] = [] as ProjectItem[]
  get projects(): ProjectItem[] { return this.#projects }
  set projects(value: ProjectItem[]) {
    this.#projects = value
    this.#controller.setProjects(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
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
    n0.setAttribute('data-slot', "hero-projects")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "hero-projects-side")
    const n2 = document.createElement('h1')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createComment('if')
    const n4show = toggle(n4, () => {
      const n5 = document.createElement('p')
      n5.setAttribute('data-slot', "hero-projects-subheading")
      const n6 = document.createTextNode('')
      n5.append(n6)
      return { nodes: [n5], update: () => {
        n6.data = text(state.subheading)
      } }
    }, undefined)
    n1.append(n4)
    const n7 = document.createElement('ui-radio-group')
    n7.setAttribute('data-part', "hero-projects-list")
    n7.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.show($value) })
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (p: any) => p.id, (p: any) => {
      const n9 = document.createElement('ui-radio')
      const n10 = document.createElement('span')
      const n11 = document.createElement('b')
      const n12 = document.createTextNode('')
      n11.append(n12)
      n10.append(n11)
      const n13 = document.createElement('small')
      const n14 = document.createTextNode('')
      n13.append(n14)
      n10.append(n13)
      n9.append(n10)
      const n15 = document.createComment('if')
      const n15show = toggle(n15, () => {
        const n16 = document.createElement('time')
        const n17 = document.createTextNode('')
        n16.append(n17)
        return { nodes: [n16], update: () => {
          n17.data = text(p.year)
        } }
      }, undefined)
      n9.append(n15)
      const update = (next: any) => {
        p = next
        attr(n9, 'data-project', p.id)
        n12.data = text(p.name)
        n14.data = text(p.text)
        n15show(Boolean(p.year))
        if ('value' in n9) { const n9$value = p.id; queueMicrotask(() => { if ((n9 as any).value !== n9$value) (n9 as any).value = n9$value }) } else attr(n9, 'value', p.id)
      }
      update(p)
      return { node: n9, update }
    })
    n7.append(n8)
    n1.append(n7)
    const n18 = document.createElement('div')
    n18.setAttribute('data-slot', "hero-projects-foot")
    const n19 = document.createElement('button')
    n19.setAttribute('type', "button")
    n19.setAttribute('data-slot', "button")
    n19.setAttribute('data-variant', "solid")
    n19.setAttribute('data-size', "lg")
    n19.addEventListener('click', () => controller.act())
    const n20 = document.createTextNode('')
    n19.append(n20)
    n18.append(n19)
    const n21 = document.createComment('if')
    const n21show = toggle(n21, () => {
      const n22 = document.createElement('p')
      const n23 = document.createTextNode('')
      n22.append(n23)
      return { nodes: [n22], update: () => {
        n23.data = text(state.note)
      } }
    }, undefined)
    n18.append(n21)
    n1.append(n18)
    n0.append(n1)
    const n24 = document.createElement('div')
    n24.setAttribute('data-slot', "hero-projects-photos")
    const n25 = document.createComment('each')
    const n25list = keyed(n25, (p: any) => p.id, (p: any) => {
      const n26 = document.createElement('img')
      n26.setAttribute('draggable', "false")
      n26.setAttribute('decoding', "async")
      const update = (next: any) => {
        p = next
        attr(n26, 'src', p.image)
        attr(n26, 'alt', p.alt)
        attr(n26, 'data-on', p.on ? '' : undefined)
        attr(n26, 'aria-hidden', p.hidden ? 'true' : undefined)
        n26.style.setProperty('--z', text(p.z))
      }
      update(p)
      return { node: n26, update }
    })
    n24.append(n25)
    n0.append(n24)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.heading)
      n4show(Boolean(state.subheading))
      attr(n7, 'aria-label', state.label)
      n8list(state.projects)
      if ('value' in n7) { const n7$value = state.active; queueMicrotask(() => { if ((n7 as any).value !== n7$value) (n7 as any).value = n7$value }) } else attr(n7, 'value', state.active)
      n20.data = text(state.primary)
      n21show(Boolean(state.note))
      n25list(state.projects)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-projects', controller: controller, agent: {'actions':{'show':'Show a project’s photo: pass its id.','act':'Follow the button.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineHeroProjects(tag = 'us-hero-projects') {
  if (!customElements.get(tag)) customElements.define(tag, HeroProjectsElement)
}
