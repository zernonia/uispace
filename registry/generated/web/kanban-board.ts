// Generated from registry/kanban-board/kanban-board.spec.mjs: edit the spec, then run `pnpm generate`.
// A project board: the people on it, a count per column and how much is done, and the kanban itself.
// <us-kanban-board>: set `heading`, `subheading`, `columns`, `people` as properties, listen for "move" (the event's detail).
import { createKanbanBoard, type KanbanColumn, type Avatar } from '@uispace/core/blocks/kanban-board'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineAvatarStack } from './avatar-stack'
import { defineKanban } from './kanban'

export class KanbanBoardElement extends HTMLElement {

  #controller = createKanbanBoard({
    heading: undefined,
    subheading: undefined,
    columns: [] as KanbanColumn[],
    people: undefined,
    onMove: (detail) => this.dispatchEvent(new CustomEvent('move', { detail })),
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

  #columns: KanbanColumn[] = [] as KanbanColumn[]
  get columns(): KanbanColumn[] { return this.#columns }
  set columns(value: KanbanColumn[]) {
    this.#columns = value
    this.#controller.setColumns(value)
  }

  #people?: Avatar[]
  get people(): Avatar[] | undefined { return this.#people }
  set people(value: Avatar[] | undefined) {
    this.#people = value
    this.#controller.setPeople(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineAvatarStack()
    defineKanban()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "kanban-board")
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
    n7.setAttribute('data-slot', "kanban-board-bar")
    const n8 = document.createElement('us-avatar-stack') as any
    n7.append(n8)
    const n9 = document.createElement('ul')
    const n10 = document.createComment('each')
    const n10list = keyed(n10, (c: any) => c.id, (c: any) => {
      const n11 = document.createElement('li')
      const n12 = document.createTextNode('')
      n11.append(n12)
      const n13 = document.createElement('b')
      const n14 = document.createTextNode('')
      n13.append(n14)
      n11.append(n13)
      const update = (next: any) => {
        c = next
        n12.data = text(c.title)
        n14.data = text(c.count)
      }
      update(c)
      return { node: n11, update }
    })
    n9.append(n10)
    n7.append(n9)
    const n15 = document.createElement('div')
    n15.setAttribute('data-slot', "kanban-board-done")
    const n16 = document.createElement('span')
    n16.setAttribute('data-slot', "block-meter")
    n16.setAttribute('aria-hidden', "true")
    const n17 = document.createElement('i')
    n16.append(n17)
    n15.append(n16)
    const n18 = document.createElement('small')
    const n19 = document.createTextNode('')
    n18.append(n19)
    n15.append(n18)
    n7.append(n15)
    n0.append(n7)
    const n20 = document.createElement('us-kanban') as any
    n20.addEventListener('move', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.move($event.card.title, $event.from, $event.to) })
    n0.append(n20)
    const n21 = document.createElement('p')
    n21.setAttribute('data-slot', "block-note")
    n21.setAttribute('aria-live', "polite")
    const n22 = document.createTextNode('')
    n21.append(n22)
    n0.append(n21)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n8.items !== (state.people)) n8.items = state.people
      if (n8.max !== (4)) n8.max = 4
      n10list(state.summary)
      n16.style.setProperty('--used', text(state.done))
      n19.data = text(state.doneText)
      if (n20.columns !== (state.columns)) n20.columns = state.columns
      n22.data = text(state.last)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'kanban-board', controller: controller, agent: {'actions':{'move':'Move a card: pass the card id, the column it is in and the column it goes to.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineKanbanBoard(tag = 'us-kanban-board') {
  if (!customElements.get(tag)) customElements.define(tag, KanbanBoardElement)
}
