// Generated from registry/team-members/team-members.spec.mjs: edit the spec, then run `pnpm generate`.
// The team as cards dealt in one after another; each flips over to say what the person does and where they are.
// <us-team-members>: set `heading`, `subheading`, `people` as properties, listen for  (the event's detail).
import { createTeamMembers, type Person } from '@uispace/core/blocks/team-members'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class TeamMembersElement extends HTMLElement {

  #controller = createTeamMembers({
    heading: undefined as unknown as string,
    subheading: undefined,
    people: [] as Person[],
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

  #people: Person[] = [] as Person[]
  get people(): Person[] { return this.#people }
  set people(value: Person[]) {
    this.#people = value
    this.#controller.setPeople(value)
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
    n0.setAttribute('data-slot', "team-members")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "block-head")
    const n2 = document.createElement('h2')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('p')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    n0.append(n1)
    const n6 = document.createElement('ul')
    n6.setAttribute('data-slot', "team-members-grid")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (x: any) => x.id, (x: any) => {
      const n8 = document.createElement('li')
      n8.setAttribute('data-slot', "team-members-card")
      const n9 = document.createElement('button')
      n9.setAttribute('type', "button")
      n9.addEventListener('click', () => controller.flip(x.id))
      const n10 = document.createElement('span')
      n10.setAttribute('data-slot', "team-members-front")
      const n11 = document.createElement('span')
      n11.setAttribute('data-slot', "team-members-photo")
      n11.setAttribute('aria-hidden', "true")
      const n12 = document.createElement('i')
      n11.append(n12)
      const n13 = document.createElement('b')
      const n14 = document.createTextNode('')
      n13.append(n14)
      n11.append(n13)
      const n15 = document.createComment('if')
      const n15show = toggle(n15, () => {
        const n16 = document.createElement('img')
        n16.setAttribute('data-slot', "team-members-image")
        n16.setAttribute('alt', "")
        n16.setAttribute('draggable', "false")
        n16.setAttribute('decoding', "async")
        return { nodes: [n16], update: () => {
          attr(n16, 'src', x.avatar)
        } }
      }, undefined)
      n11.append(n15)
      n10.append(n11)
      const n17 = document.createElement('b')
      const n18 = document.createTextNode('')
      n17.append(n18)
      n10.append(n17)
      const n19 = document.createElement('small')
      const n20 = document.createTextNode('')
      n19.append(n20)
      n10.append(n19)
      n9.append(n10)
      const n21 = document.createElement('span')
      n21.setAttribute('data-slot', "team-members-back")
      const n22 = document.createElement('b')
      const n23 = document.createTextNode('')
      n22.append(n23)
      n21.append(n22)
      const n24 = document.createElement('span')
      const n25 = document.createTextNode('')
      n24.append(n25)
      n21.append(n24)
      const n26 = document.createComment('if')
      const n26show = toggle(n26, () => {
        const n27 = document.createElement('small')
        const n28 = document.createTextNode("📍 ")
        n27.append(n28)
        const n29 = document.createTextNode('')
        n27.append(n29)
        return { nodes: [n27], update: () => {
          n29.data = text(x.location)
        } }
      }, undefined)
      n21.append(n26)
      n9.append(n21)
      n8.append(n9)
      const update = (next: any) => {
        x = next
        attr(n8, 'data-flipped', x.flipped ? '' : undefined)
        n8.style.setProperty('--i', text(x.i))
        n8.style.setProperty('--hue', text(x.hue))
        attr(n9, 'aria-pressed', x.flipped ? 'true' : 'false')
        n14.data = text(x.initials)
        n15show(Boolean(x.avatar))
        n18.data = text(x.name)
        n20.data = text(x.role)
        n23.data = text(x.name)
        n25.data = text(x.bio)
        n26show(Boolean(x.location))
      }
      update(x)
      return { node: n8, update }
    })
    n6.append(n7)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.heading)
      n5.data = text(state.subheading)
      n7list(state.people)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'team-members', controller: controller, agent: {'actions':{'flip':'Turn a person’s card over: pass their id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineTeamMembers(tag = 'us-team-members') {
  if (!customElements.get(tag)) customElements.define(tag, TeamMembersElement)
}
