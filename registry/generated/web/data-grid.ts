// Generated from registry/data-grid/data-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A spreadsheet for your rows: edit in place, copy and paste with Excel, sort, resize and pin columns, undo. Ten thousand rows scroll like ten.
// <us-data-grid>: set `columns`, `rows`, `rowKey`, `label`, `height` as properties, listen for "rowschange", "sort" (the event's detail).
import { createDataGrid, type GridColumn, type GridRow } from '@uispace/core/data-grid'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class DataGridElement extends HTMLElement {

  #controller = createDataGrid({
    columns: [] as GridColumn[],
    rows: [] as GridRow[],
    rowKey: undefined,
    label: undefined,
    height: undefined,
    onRowsChange: (detail) => this.dispatchEvent(new CustomEvent('rowschange', { detail })),
    onSort: (detail) => this.dispatchEvent(new CustomEvent('sort', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #columns: GridColumn[] = [] as GridColumn[]
  get columns(): GridColumn[] { return this.#columns }
  set columns(value: GridColumn[]) {
    this.#columns = value
    this.#controller.setColumns(value)
  }

  #rows: GridRow[] = [] as GridRow[]
  get rows(): GridRow[] { return this.#rows }
  set rows(value: GridRow[]) {
    this.#rows = value
    this.#controller.setRows(value)
  }

  #rowKey?: string
  get rowKey(): string | undefined { return this.#rowKey }
  set rowKey(value: string | undefined) {
    this.#rowKey = value
    this.#controller.setRowKey(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
  }

  #height?: number
  get height(): number | undefined { return this.#height }
  set height(value: number | undefined) {
    this.#height = value
    this.#controller.setHeight(value)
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
    n0.setAttribute('data-slot', "data-grid")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "data-grid-view")
    n1.setAttribute('role', "grid")
    n1.setAttribute('tabindex', "0")
    n1.setAttribute('aria-multiselectable', "true")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "data-grid-heads")
    n2.setAttribute('role', "row")
    const n3 = document.createElement('span')
    n3.setAttribute('data-slot', "data-grid-side")
    n3.setAttribute('aria-hidden', "true")
    n2.append(n3)
    const n4 = document.createComment('each')
    const n4list = keyed(n4, (h: any) => h.id, (h: any) => {
      const n5 = document.createElement('div')
      n5.setAttribute('data-slot', "data-grid-head")
      n5.setAttribute('role', "columnheader")
      const n6 = document.createElement('button')
      n6.setAttribute('type', "button")
      n6.setAttribute('data-slot', "data-grid-sort")
      n6.setAttribute('tabindex', "-1")
      n6.addEventListener('click', () => controller.sortBy(h.id))
      const n7 = document.createElement('span')
      const n8 = document.createTextNode('')
      n7.append(n8)
      n6.append(n7)
      const n9 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n9.setAttribute('viewBox', "0 0 16 16")
      n9.setAttribute('aria-hidden', "true")
      const n10 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n10.setAttribute('d', "M8 3v10")
      n9.append(n10)
      const n11 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n11.setAttribute('d', "m4.5 9.5 3.5 3.5 3.5-3.5")
      n9.append(n11)
      n6.append(n9)
      n5.append(n6)
      const n12 = document.createElement('button')
      n12.setAttribute('type', "button")
      n12.setAttribute('data-slot', "data-grid-pin")
      n12.setAttribute('tabindex', "-1")
      n12.addEventListener('click', () => controller.pin(h.id))
      const n13 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n13.setAttribute('viewBox', "0 0 16 16")
      n13.setAttribute('aria-hidden', "true")
      const n14 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n14.setAttribute('d', "M5.5 2.5h5l-.7 4 2 2.2H4.200l2-2.200z")
      n13.append(n14)
      const n15 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n15.setAttribute('d', "M8 8.700V13.500")
      n13.append(n15)
      n12.append(n13)
      n5.append(n12)
      const n16 = document.createElement('span')
      n16.setAttribute('data-slot', "data-grid-resize")
      n16.setAttribute('aria-hidden', "true")
      n5.append(n16)
      const update = (next: any) => {
        h = next
        attr(n5, 'aria-colindex', h.col)
        attr(n5, 'aria-sort', h.sort)
        attr(n5, 'data-pinned', h.pin ? '' : undefined)
        attr(n5, 'data-last', h.last ? '' : undefined)
        attr(n5, 'data-type', h.type)
        attr(n5, 'data-lit', h.lit ? '' : undefined)
        n5.style.setProperty('--x', text(h.x))
        n5.style.setProperty('--w', text(h.w))
        n8.data = text(h.label)
        attr(n12, 'aria-label', h.pinLabel)
        attr(n12, 'aria-pressed', h.pin ? 'true' : 'false')
        attr(n16, 'data-id', h.id)
        attr(n16, 'data-on', h.resizing ? '' : undefined)
      }
      update(h)
      return { node: n5, update }
    })
    n2.append(n4)
    n1.append(n2)
    const n17 = document.createElement('div')
    n17.setAttribute('data-slot', "data-grid-rows")
    n17.setAttribute('role', "rowgroup")
    const n18 = document.createComment('each')
    const n18list = keyed(n18, (r: any) => r.id, (r: any) => {
      const n19 = document.createElement('div')
      n19.setAttribute('data-slot', "data-grid-row")
      n19.setAttribute('role', "row")
      const n20 = document.createElement('span')
      n20.setAttribute('data-slot', "data-grid-side")
      n20.setAttribute('aria-hidden', "true")
      const n21 = document.createTextNode('')
      n20.append(n21)
      n19.append(n20)
      const n22 = document.createComment('each')
      const n22list = keyed(n22, (c: any) => c.id, (c: any) => {
        const n23 = document.createElement('div')
        n23.setAttribute('data-slot', "data-grid-cell")
        n23.setAttribute('role', "gridcell")
        const n24 = document.createComment('if')
        const n24show = toggle(n24, () => {
          const n25 = document.createElement('span')
          n25.setAttribute('data-slot', "data-grid-check")
          n25.setAttribute('aria-hidden', "true")
          const n26 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n26.setAttribute('viewBox', "0 0 16 16")
          n26.setAttribute('aria-hidden', "true")
          const n27 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n27.setAttribute('d', "m3.5 8.5 3 3 6-6.500")
          n26.append(n27)
          n25.append(n26)
          return { nodes: [n25], update: () => {
            attr(n25, 'data-on', c.on ? '' : undefined)
          } }
        }, () => {
          const n28 = document.createElement('span')
          n28.setAttribute('data-slot', "data-grid-text")
          const n29 = document.createTextNode('')
          n28.append(n29)
          return { nodes: [n28], update: () => {
            n29.data = text(c.text)
          } }
        })
        n23.append(n24)
        const update = (next: any) => {
          c = next
          attr(n23, 'id', c.dom)
          attr(n23, 'aria-colindex', c.col)
          attr(n23, 'aria-label', c.aria)
          attr(n23, 'aria-readonly', c.locked ? 'true' : undefined)
          attr(n23, 'aria-selected', c.active || c.inside ? 'true' : 'false')
          attr(n23, 'data-type', c.type)
          attr(n23, 'data-pinned', c.pin ? '' : undefined)
          attr(n23, 'data-last', c.last ? '' : undefined)
          attr(n23, 'data-active', c.active ? '' : undefined)
          attr(n23, 'data-inside', c.inside ? '' : undefined)
          attr(n23, 'data-flash', c.flash)
          attr(n23, 'data-tint', c.tint ? '' : undefined)
          n23.style.setProperty('--c', text(c.tint))
          n23.style.setProperty('--x', text(c.x))
          n23.style.setProperty('--w', text(c.w))
          n24show(Boolean(c.type === 'check'))
        }
        update(c)
        return { node: n23, update }
      })
      n19.append(n22)
      const update = (next: any) => {
        r = next
        attr(n19, 'aria-rowindex', r.aria)
        attr(n19, 'data-r', r.r)
        attr(n19, 'data-lit', r.lit ? '' : undefined)
        n19.style.setProperty('--y', text(r.y))
        n21.data = text(r.n)
        n22list(r.cells)
      }
      update(r)
      return { node: n19, update }
    })
    n17.append(n18)
    const n30 = document.createComment('if')
    const n30show = toggle(n30, () => {
      const n31 = document.createElement('input')
      n31.setAttribute('data-slot', "data-grid-editor")
      n31.setAttribute('autocomplete', "off")
      return { nodes: [n31], update: () => {
        attr(n31, 'type', state.editor?.type)
        attr(n31, 'aria-label', state.editor?.label)
        attr(n31, 'data-pinned', state.editor?.pin ? '' : undefined)
        n31.style.setProperty('--x', text(state.editor?.x))
        n31.style.setProperty('--y', text(state.editor?.y))
        n31.style.setProperty('--w', text(state.editor?.w))
      } }
    }, undefined)
    n17.append(n30)
    const n32 = document.createComment('if')
    const n32show = toggle(n32, () => {
      const n33 = document.createElement('select')
      n33.setAttribute('data-slot', "data-grid-editor")
      const n34 = document.createComment('each')
      const n34list = keyed(n34, (o: any) => o.value, (o: any) => {
        const n35 = document.createElement('option')
        const n36 = document.createTextNode('')
        n35.append(n36)
        const update = (next: any) => {
          o = next
          attr(n35, 'value', o.value)
          n36.data = text(o.label)
        }
        update(o)
        return { node: n35, update }
      })
      n33.append(n34)
      return { nodes: [n33], update: () => {
        attr(n33, 'aria-label', state.editor?.label)
        n33.style.setProperty('--x', text(state.editor?.x))
        n33.style.setProperty('--y', text(state.editor?.y))
        n33.style.setProperty('--w', text(state.editor?.w))
        n34list(state.choices)
      } }
    }, undefined)
    n17.append(n32)
    n1.append(n17)
    n0.append(n1)
    const n37 = document.createElement('footer')
    n37.setAttribute('data-slot', "data-grid-foot")
    const n38 = document.createElement('span')
    const n39 = document.createTextNode('')
    n38.append(n39)
    n37.append(n38)
    const n40 = document.createElement('p')
    n40.setAttribute('data-slot', "data-grid-said")
    n40.setAttribute('aria-live', "polite")
    const n41 = document.createTextNode('')
    n40.append(n41)
    n37.append(n40)
    const n42 = document.createElement('dl')
    n42.setAttribute('data-slot', "data-grid-stats")
    const n43 = document.createComment('each')
    const n43list = keyed(n43, (s: any) => s.id, (s: any) => {
      const n44 = document.createElement('div')
      const n45 = document.createElement('dt')
      const n46 = document.createTextNode('')
      n45.append(n46)
      n44.append(n45)
      const n47 = document.createElement('dd')
      const n48 = document.createTextNode('')
      n47.append(n48)
      n44.append(n47)
      const update = (next: any) => {
        s = next
        n46.data = text(s.label)
        n48.data = text(s.value)
      }
      update(s)
      return { node: n44, update }
    })
    n42.append(n43)
    n37.append(n42)
    n0.append(n37)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--height', text(state.height))
      attr(n1, 'aria-label', state.label)
      attr(n1, 'aria-rowcount', state.rowCount)
      attr(n1, 'aria-colcount', state.colCount)
      attr(n1, 'aria-activedescendant', state.active)
      attr(n2, 'aria-rowindex', 1)
      n2.style.setProperty('--wide', text(state.wide))
      n4list(state.heads)
      n17.style.setProperty('--wide', text(state.wide))
      n17.style.setProperty('--tall', text(state.tall))
      n18list(state.rows)
      n30show(Boolean(state.editor?.kind === 'input'))
      n32show(Boolean(state.editor?.kind === 'choice'))
      n39.data = text(state.count)
      n41.data = text(state.said)
      n43list(state.stats)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'data-grid', controller: controller, agent: {'actions':{'sortBy':'Sort by a column: pass its id. Again reverses, a third time clears.','pin':'Pin or unpin a column at the left: pass its id.','setCell':'Set one cell: pass the row’s key, the column’s id and the value as text.','undo':'Take back the last change.','redo':'Do it again.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDataGrid(tag = 'us-data-grid') {
  if (!customElements.get(tag)) customElements.define(tag, DataGridElement)
}
