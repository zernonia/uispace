// Generated from registry/team-grid/team-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// The people behind the product, as cards that turn over on hover or focus to show a line about each person.
// <us-team-grid>: set `title`, `subtitle`, `members` as properties, listen for  (the event's detail).
import { createTeamGrid, type Member } from '@uispace/core/blocks/team-grid'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class TeamGridElement extends HTMLElement {

  #controller = createTeamGrid({
    title: undefined as unknown as string,
    subtitle: undefined,
    members: [] as Member[],
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #title: string = undefined as unknown as string
  get title(): string { return this.#title }
  set title(value: string) {
    this.#title = value
    this.#controller.setTitle(value)
  }

  #subtitle?: string
  get subtitle(): string | undefined { return this.#subtitle }
  set subtitle(value: string | undefined) {
    this.#subtitle = value
    this.#controller.setSubtitle(value)
  }

  #members: Member[] = [] as Member[]
  get members(): Member[] { return this.#members }
  set members(value: Member[]) {
    this.#members = value
    this.#controller.setMembers(value)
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
    n0.setAttribute('data-slot', "team-grid")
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
    n6.setAttribute('data-slot', "team-grid-list")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (m: any) => m.id, (m: any) => {
      const n8 = document.createElement('li')
      n8.setAttribute('data-slot', "team-grid-card")
      const n9 = document.createElement('button')
      n9.setAttribute('type', "button")
      n9.setAttribute('data-slot', "team-grid-inner")
      const n10 = document.createElement('div')
      n10.setAttribute('data-slot', "team-grid-front")
      const n11 = document.createElement('span')
      n11.setAttribute('data-slot', "team-grid-avatar")
      n11.setAttribute('aria-hidden', "true")
      const n12 = document.createComment('if')
      const n12show = toggle(n12, () => {
        const n13 = document.createElement('img')
        n13.setAttribute('data-slot', "team-grid-image")
        n13.setAttribute('alt', "")
        n13.setAttribute('draggable', "false")
        n13.setAttribute('decoding', "async")
        return { nodes: [n13], update: () => {
          attr(n13, 'src', m.avatar)
        } }
      }, undefined)
      n11.append(n12)
      const n14 = document.createTextNode('')
      n11.append(n14)
      n10.append(n11)
      const n15 = document.createElement('b')
      const n16 = document.createTextNode('')
      n15.append(n16)
      n10.append(n15)
      const n17 = document.createElement('small')
      const n18 = document.createTextNode('')
      n17.append(n18)
      n10.append(n17)
      n9.append(n10)
      const n19 = document.createElement('div')
      n19.setAttribute('data-slot', "team-grid-back")
      const n20 = document.createElement('p')
      const n21 = document.createTextNode('')
      n20.append(n21)
      n19.append(n20)
      n9.append(n19)
      n8.append(n9)
      const update = (next: any) => {
        m = next
        n8.style.setProperty('--member-color', text(m.color))
        n12show(Boolean(m.avatar))
        n14.data = text(m.initials)
        n16.data = text(m.name)
        n18.data = text(m.role)
        n21.data = text(m.bio)
      }
      update(m)
      return { node: n8, update }
    })
    n6.append(n7)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.title)
      n5.data = text(state.subtitle)
      n7list(state.members)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'team-grid', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineTeamGrid(tag = 'us-team-grid') {
  if (!customElements.get(tag)) customElements.define(tag, TeamGridElement)
}
