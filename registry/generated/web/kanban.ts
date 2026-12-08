// Generated from registry/kanban/kanban.spec.mjs: edit the spec, then run `pnpm generate`.
// Columns of cards you drag within and between columns; the others make room with a spring. Space and arrows work too.
// <uv-kanban>: set `columns` as properties, listen for "move" (the event's detail).
import { createKanban, type KanbanColumn, type KanbanCard } from '@uiverse/core/kanban'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class KanbanElement extends HTMLElement {

  #given?: Node[]
  #controller = createKanban({
    columns: [] as KanbanColumn[],
    onMove: (detail) => this.dispatchEvent(new CustomEvent('move', { detail })),
  })
  #unsubscribe?: () => void

  #columns: KanbanColumn[] = [] as KanbanColumn[]
  get columns(): KanbanColumn[] { return this.#columns }
  set columns(value: KanbanColumn[]) {
    this.#columns = value
    this.#controller.setColumns(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "kanban")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (column: any) => column.id, (column: any) => {
      const n2 = document.createElement('section')
      n2.setAttribute('data-slot', "kanban-column")
      const n3 = document.createElement('header')
      n3.setAttribute('data-slot', "kanban-column-head")
      const n4 = document.createElement('span')
      const n5 = document.createTextNode('')
      n4.append(n5)
      n3.append(n4)
      const n6 = document.createElement('span')
      n6.setAttribute('data-slot', "kanban-count")
      const n7 = document.createTextNode('')
      n6.append(n7)
      n3.append(n6)
      n2.append(n3)
      const n8 = document.createElement('div')
      n8.setAttribute('data-slot', "kanban-cards")
      const n9 = document.createComment('each')
      const n9list = keyed(n9, (card: any) => card.id, (card: any) => {
        const n10 = document.createElement('div')
        n10.setAttribute('data-slot', "kanban-card")
        n10.setAttribute('tabindex', "0")
        n10.setAttribute('role', "button")
        const n11 = document.createElement('span')
        n11.setAttribute('data-slot', "kanban-card-title")
        const n12 = document.createTextNode('')
        n11.append(n12)
        n10.append(n11)
        const n13 = document.createComment('if')
        const n13show = toggle(n13, () => {
          const n14 = document.createElement('span')
          n14.setAttribute('data-slot', "kanban-card-tag")
          const n15 = document.createTextNode('')
          n14.append(n15)
          return { nodes: [n14], update: () => {
            n15.data = text(card.tag ?? '')
          } }
        }, undefined)
        n10.append(n13)
        const update = (next: any) => {
          card = next
          attr(n10, 'data-id', card.id)
          attr(n10, 'aria-label', card.title)
          attr(n10, 'data-dragging', state.dragging === card.id ? '' : undefined)
          attr(n10, 'data-lifted', state.lifted === card.id ? '' : undefined)
          attr(n10, 'aria-pressed', state.lifted === card.id ? 'true' : 'false')
          n12.data = text(card.title)
          n13show(Boolean(card.tag))
        }
        update(card)
        return { node: n10, update }
      })
      n8.append(n9)
      n2.append(n8)
      const update = (next: any) => {
        column = next
        attr(n2, 'data-id', column.id)
        attr(n2, 'aria-label', column.title)
        n5.data = text(column.title)
        n7.data = text(column.cards.length)
        n9list(column.cards)
      }
      update(column)
      return { node: n2, update }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      n1list(state.columns)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineKanban(tag = 'uv-kanban') {
  if (!customElements.get(tag)) customElements.define(tag, KanbanElement)
}
