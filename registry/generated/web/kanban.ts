// Generated from registry/kanban/kanban.spec.mjs: edit the spec, then run `pnpm generate`.
// Columns of cards you drag within and between columns; the others make room with a spring. Space and arrows work too.
// <us-kanban>: set `columns` as properties, listen for "move" (the event's detail).
import { createKanban, type KanbanColumn, type KanbanCard } from '@uispace/core/kanban'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class KanbanElement extends HTMLElement {
  renderCard?: (card: KanbanCard) => Node | string
  renderHeader?: (column: KanbanColumn) => Node | string
  #controller = createKanban({
    columns: [] as KanbanColumn[],
    onMove: (detail) => this.dispatchEvent(new CustomEvent('move', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #columns: KanbanColumn[] = [] as KanbanColumn[]
  get columns(): KanbanColumn[] { return this.#columns }
  set columns(value: KanbanColumn[]) {
    this.#columns = value
    this.#controller.setColumns(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "kanban")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (col: any) => col.id, (col: any) => {
      const n2 = document.createElement('section')
      n2.setAttribute('data-slot', "kanban-column")
      const n3 = document.createElement('header')
      n3.setAttribute('data-slot', "kanban-column-head")
      const n4 = document.createElement('span')
      n4.style.display = 'contents'
      const n4render = this.renderHeader
      const n4fallback = n4render ? undefined : (() => {
        const n5 = document.createElement('span')
        const n6 = document.createTextNode('')
        n5.append(n6)
        const n7 = document.createElement('span')
        n7.setAttribute('data-slot', "kanban-count")
        const n8 = document.createTextNode('')
        n7.append(n8)
        n4.append(n5, n7)
        return () => {
          n6.data = text(col.title)
          n8.data = text(col.cards.length)
        }
      })()
      let n4last: unknown
      n3.append(n4)
      n2.append(n3)
      const n9 = document.createElement('div')
      n9.setAttribute('data-slot', "kanban-cards")
      const n10 = document.createComment('each')
      const n10list = keyed(n10, (c: any) => c.id, (c: any) => {
        const n11 = document.createElement('div')
        n11.setAttribute('data-slot', "kanban-card")
        n11.setAttribute('tabindex', "0")
        n11.setAttribute('role', "button")
        const n12 = document.createElement('span')
        n12.style.display = 'contents'
        const n12render = this.renderCard
        const n12fallback = n12render ? undefined : (() => {
          const n13 = document.createComment('if')
          const n13show = toggle(n13, () => {
            const n14 = document.createElement('img')
            n14.setAttribute('data-slot', "kanban-card-image")
            n14.setAttribute('alt', "")
            n14.setAttribute('draggable', "false")
            n14.setAttribute('decoding', "async")
            return { nodes: [n14], update: () => {
              attr(n14, 'src', c.image ?? '')
            } }
          }, undefined)
          const n15 = document.createElement('span')
          n15.setAttribute('data-slot', "kanban-card-title")
          const n16 = document.createTextNode('')
          n15.append(n16)
          const n17 = document.createComment('if')
          const n17show = toggle(n17, () => {
            const n18 = document.createElement('span')
            n18.setAttribute('data-slot', "kanban-card-foot")
            const n19 = document.createComment('if')
            const n19show = toggle(n19, () => {
              const n20 = document.createElement('span')
              n20.setAttribute('data-slot', "kanban-card-tag")
              const n21 = document.createTextNode('')
              n20.append(n21)
              return { nodes: [n20], update: () => {
                attr(n20, 'data-hue', c.hue === undefined ? undefined : '')
                n20.style.setProperty('--hue', text(c.hue ?? 0))
                n21.data = text(c.tag ?? '')
              } }
            }, undefined)
            n18.append(n19)
            const n22 = document.createComment('if')
            const n22show = toggle(n22, () => {
              const n23 = document.createElement('span')
              n23.setAttribute('data-slot', "kanban-card-people")
              const n24 = document.createComment('each')
              const n24list = keyed(n24, (who: any) => who.name, (who: any) => {
                const n25 = document.createElement('img')
                n25.setAttribute('draggable', "false")
                n25.setAttribute('decoding', "async")
                const update = (next: any) => {
                  who = next
                  attr(n25, 'src', who.src ?? '')
                  attr(n25, 'alt', who.name)
                }
                update(who)
                return { node: n25, update }
              })
              n23.append(n24)
              return { nodes: [n23], update: () => {
                n24list((c.people ?? []))
              } }
            }, undefined)
            n18.append(n22)
            return { nodes: [n18], update: () => {
              n19show(Boolean(c.tag))
              n22show(Boolean(c.people))
            } }
          }, undefined)
          n12.append(n13, n15, n17)
          return () => {
            n13show(Boolean(c.image))
            n16.data = text(c.title)
            n17show(Boolean(c.tag || c.people))
          }
        })()
        let n12last: unknown
        n11.append(n12)
        const update = (next: any) => {
          c = next
          attr(n11, 'data-id', c.id)
          attr(n11, 'data-dragging', state.dragging === c.id ? '' : undefined)
          attr(n11, 'data-lifted', state.lifted === c.id ? '' : undefined)
          attr(n11, 'aria-pressed', state.lifted === c.id ? 'true' : 'false')
          if (n12render && n12last !== (c)) {
            n12last = c
            n12.replaceChildren(...[n12render(c)].flat())
          }
          n12fallback?.()
        }
        update(c)
        return { node: n11, update }
      })
      n9.append(n10)
      n2.append(n9)
      const update = (next: any) => {
        col = next
        attr(n2, 'data-id', col.id)
        attr(n2, 'aria-label', col.title)
        if (n4render && n4last !== (col)) {
          n4last = col
          n4.replaceChildren(...[n4render(col)].flat())
        }
        n4fallback?.()
        n10list(col.cards)
      }
      update(col)
      return { node: n2, update }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n1list(state.columns)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'kanban', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineKanban(tag = 'us-kanban') {
  if (!customElements.get(tag)) customElements.define(tag, KanbanElement)
}
