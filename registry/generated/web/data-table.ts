// Generated from registry/data-table/data-table.spec.mjs: edit the spec, then run `pnpm generate`.
// A table sortable by any column (again to reverse, again to clear); rows glide to their new places.
// <us-data-table>: set `columns`, `rows` as properties, listen for "sort" (the event's detail).
import { createDataTable, type TableColumn, type TableRow } from '@uispace/core/data-table'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class DataTableElement extends HTMLElement {

  #controller = createDataTable({
    columns: [] as TableColumn[],
    rows: [] as TableRow[],
    onSort: (detail) => this.dispatchEvent(new CustomEvent('sort', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #columns: TableColumn[] = [] as TableColumn[]
  get columns(): TableColumn[] { return this.#columns }
  set columns(value: TableColumn[]) {
    this.#columns = value
    this.#controller.setColumns(value)
  }

  #rows: TableRow[] = [] as TableRow[]
  get rows(): TableRow[] { return this.#rows }
  set rows(value: TableRow[]) {
    this.#rows = value
    this.#controller.setRows(value)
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
    n0.setAttribute('data-slot', "data-table")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('table')
    n1.setAttribute('data-slot', "table")
    const n2 = document.createElement('thead')
    const n3 = document.createElement('tr')
    const n4 = document.createComment('each')
    const n4list = keyed(n4, (head: any) => head.key, (head: any) => {
      const n5 = document.createElement('th')
      n5.setAttribute('scope', "col")
      const n6 = document.createComment('if')
      const n6show = toggle(n6, () => {
        const n7 = document.createElement('button')
        n7.setAttribute('type', "button")
        n7.setAttribute('data-slot', "data-table-sort")
        n7.addEventListener('click', () => controller.sort(head.key))
        const n8 = document.createTextNode('')
        n7.append(n8)
        const n9 = document.createElement('span')
        n9.setAttribute('data-slot', "data-table-sort-icon")
        n9.setAttribute('aria-hidden', "true")
        n7.append(n9)
        return { nodes: [n7], update: () => {
          attr(n7, 'data-sort', head.sort)
          n8.data = text(head.label)
        } }
      }, () => {
        const n10 = document.createElement('span')
        const n11 = document.createTextNode('')
        n10.append(n11)
        return { nodes: [n10], update: () => {
          n11.data = text(head.label)
        } }
      })
      n5.append(n6)
      const update = (next: any) => {
        head = next
        attr(n5, 'aria-sort', head.sortable ? head.sort : undefined)
        attr(n5, 'data-align', head.align)
        n6show(Boolean(head.sortable))
      }
      update(head)
      return { node: n5, update }
    })
    n3.append(n4)
    n2.append(n3)
    n1.append(n2)
    const n12 = document.createElement('tbody')
    const n13 = document.createComment('each')
    const n13list = keyed(n13, (line: any) => line.id, (line: any) => {
      const n14 = document.createElement('tr')
      const n15 = document.createComment('each')
      const n15list = keyed(n15, (cell: any) => cell.key, (cell: any) => {
        const n16 = document.createElement('td')
        const n17 = document.createTextNode('')
        n16.append(n17)
        const update = (next: any) => {
          cell = next
          attr(n16, 'data-align', cell.align)
          n17.data = text(cell.text)
        }
        update(cell)
        return { node: n16, update }
      })
      n14.append(n15)
      const update = (next: any) => {
        line = next
        attr(n14, 'data-id', line.id)
        n15list(line.cells)
      }
      update(line)
      return { node: n14, update }
    })
    n12.append(n13)
    n1.append(n12)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n4list(state.heads)
      n13list(state.lines)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'data-table', controller: controller, agent: {'actions':{'sort':'Sort by a column: pass its key. Again reverses, a third time clears.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDataTable(tag = 'us-data-table') {
  if (!customElements.get(tag)) customElements.define(tag, DataTableElement)
}
