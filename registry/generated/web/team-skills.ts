// Generated from registry/team-skills/team-skills.spec.mjs: edit the spec, then run `pnpm generate`.
// Team skills: pick a person and the radar compares them with the team average.
// <us-team-skills>: set `heading`, `subheading`, `people`, `skills`, `person` as properties, listen for "pick" (the event's detail).
import { createTeamSkills, type SkillPerson } from '@uispace/core/blocks/team-skills'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineRadarChart } from './radar-chart'

export class TeamSkillsElement extends HTMLElement {

  #controller = createTeamSkills({
    heading: undefined,
    subheading: undefined,
    people: [] as SkillPerson[],
    skills: [] as string[],
    person: undefined,
    onPick: (detail) => this.dispatchEvent(new CustomEvent('pick', { detail })),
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

  #people: SkillPerson[] = [] as SkillPerson[]
  get people(): SkillPerson[] { return this.#people }
  set people(value: SkillPerson[]) {
    this.#people = value
    this.#controller.setPeople(value)
  }

  #skills: string[] = [] as string[]
  get skills(): string[] { return this.#skills }
  set skills(value: string[]) {
    this.#skills = value
    this.#controller.setSkills(value)
  }

  #person?: string
  get person(): string | undefined { return this.#person }
  set person(value: string | undefined) {
    this.#person = value
    this.#controller.setPerson(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineRadarChart()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "team-skills")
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
    n7.setAttribute('data-slot', "team-skills-grid")
    const n8 = document.createElement('ul')
    n8.setAttribute('data-slot', "team-skills-people")
    const n9 = document.createComment('each')
    const n9list = keyed(n9, (x: any) => x.id, (x: any) => {
      const n10 = document.createElement('li')
      const n11 = document.createElement('button')
      n11.setAttribute('type', "button")
      n11.addEventListener('click', () => controller.pick(x.id))
      const n12 = document.createElement('span')
      n12.setAttribute('data-slot', "social-post-avatar")
      n12.setAttribute('aria-hidden', "true")
      const n13 = document.createComment('if')
      const n13show = toggle(n13, () => {
        const n14 = document.createElement('img')
        n14.setAttribute('alt', "")
        n14.setAttribute('decoding', "async")
        return { nodes: [n14], update: () => {
          attr(n14, 'src', x.avatar)
        } }
      }, undefined)
      n12.append(n13)
      const n15 = document.createTextNode('')
      n12.append(n15)
      n11.append(n12)
      const n16 = document.createElement('span')
      const n17 = document.createElement('b')
      const n18 = document.createTextNode('')
      n17.append(n18)
      n16.append(n17)
      const n19 = document.createElement('small')
      const n20 = document.createTextNode('')
      n19.append(n20)
      n16.append(n19)
      n11.append(n16)
      n10.append(n11)
      const update = (next: any) => {
        x = next
        attr(n11, 'aria-pressed', x.on ? 'true' : 'false')
        n13show(Boolean(x.avatar))
        n15.data = text(x.initials)
        n18.data = text(x.name)
        n20.data = text(x.role)
      }
      update(x)
      return { node: n10, update }
    })
    n8.append(n9)
    n7.append(n8)
    const n21 = document.createElement('article')
    n21.setAttribute('data-slot', "block-panel")
    n21.setAttribute('data-panel', "radar")
    const n22 = document.createElement('header')
    n22.setAttribute('data-slot', "block-panel-head")
    const n23 = document.createElement('h3')
    const n24 = document.createTextNode('')
    n23.append(n24)
    n22.append(n23)
    const n25 = document.createElement('span')
    n25.setAttribute('data-slot', "block-note")
    const n26 = document.createTextNode('')
    n25.append(n26)
    n22.append(n25)
    n21.append(n22)
    const n27 = document.createElement('us-radar-chart') as any
    n21.append(n27)
    const n28 = document.createElement('p')
    n28.setAttribute('data-slot', "block-note")
    n28.setAttribute('aria-live', "polite")
    const n29 = document.createTextNode('')
    n28.append(n29)
    n21.append(n28)
    n7.append(n21)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n9list(state.list)
      n24.data = text(state.name)
      n26.data = text(state.role)
      if (n27.series !== (state.series)) n27.series = state.series
      if (n27.data !== (state.rows)) n27.data = state.rows
      if (n27.max !== (100)) n27.max = 100
      n29.data = text(state.best)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'team-skills', controller: controller, agent: {'actions':{'pick':'Compare one person with the team: pass their id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineTeamSkills(tag = 'us-team-skills') {
  if (!customElements.get(tag)) customElements.define(tag, TeamSkillsElement)
}
