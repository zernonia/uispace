// Generated from registry/data-grid/data-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A spreadsheet for your rows: edit in place, copy and paste with Excel, sort, resize and pin columns, undo. Ten thousand rows scroll like ten.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createDataGrid, type GridColumn, type GridRow, type GridChange } from '@uispace/core/data-grid'

@Component({
  selector: 'us-data-grid',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="data-grid" data-us [attr.class]="hostClass()" [style.--height]="state().height">
      <div data-slot="data-grid-view" role="grid" tabindex="0" aria-multiselectable="true" [attr.aria-label]="state().label" [attr.aria-rowcount]="state().rowCount" [attr.aria-colcount]="state().colCount" [attr.aria-activedescendant]="state().active">
        <div data-slot="data-grid-heads" role="row" [attr.aria-rowindex]="1" [style.--wide]="state().wide">
          <span data-slot="data-grid-side" aria-hidden="true"></span>
          @for (h of state().heads; track h.id) {
            <div data-slot="data-grid-head" role="columnheader" [attr.aria-colindex]="h.col" [attr.aria-sort]="h.sort" [attr.data-pinned]="h.pin ? '' : undefined" [attr.data-last]="h.last ? '' : undefined" [attr.data-type]="h.type" [attr.data-lit]="h.lit ? '' : undefined" [style.--x]="h.x" [style.--w]="h.w">
              <button type="button" data-slot="data-grid-sort" tabindex="-1" (click)="controller.sortBy(h.id)">
                <span>{{ h.label }}</span>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M8 3v10"></path>
                  <path d="m4.5 9.5 3.5 3.5 3.5-3.5"></path>
                </svg>
              </button>
              <button type="button" data-slot="data-grid-pin" tabindex="-1" [attr.aria-label]="h.pinLabel" [attr.aria-pressed]="h.pin ? 'true' : 'false'" (click)="controller.pin(h.id)">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M5.5 2.5h5l-.7 4 2 2.2H4.200l2-2.200z"></path>
                  <path d="M8 8.700V13.500"></path>
                </svg>
              </button>
              <span data-slot="data-grid-resize" aria-hidden="true" [attr.data-id]="h.id" [attr.data-on]="h.resizing ? '' : undefined"></span>
            </div>
          }
        </div>
        <div data-slot="data-grid-rows" role="rowgroup" [style.--wide]="state().wide" [style.--tall]="state().tall">
          @for (r of state().rows; track r.id) {
            <div data-slot="data-grid-row" role="row" [attr.aria-rowindex]="r.aria" [attr.data-r]="r.r" [attr.data-lit]="r.lit ? '' : undefined" [style.--y]="r.y">
              <span data-slot="data-grid-side" aria-hidden="true">{{ r.n }}</span>
              @for (c of r.cells; track c.id) {
                <div data-slot="data-grid-cell" role="gridcell" [attr.id]="c.dom" [attr.aria-colindex]="c.col" [attr.aria-label]="c.aria" [attr.aria-readonly]="c.locked ? 'true' : undefined" [attr.aria-selected]="c.active || c.inside ? 'true' : 'false'" [attr.data-type]="c.type" [attr.data-pinned]="c.pin ? '' : undefined" [attr.data-last]="c.last ? '' : undefined" [attr.data-active]="c.active ? '' : undefined" [attr.data-inside]="c.inside ? '' : undefined" [attr.data-flash]="c.flash" [attr.data-tint]="c.tint ? '' : undefined" [style.--c]="c.tint" [style.--x]="c.x" [style.--w]="c.w">
                  @if (c.type === 'check') {
                    <span data-slot="data-grid-check" aria-hidden="true" [attr.data-on]="c.on ? '' : undefined">
                      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-6.500"></path></svg>
                    </span>
                  } @else {
                    <span data-slot="data-grid-text">{{ c.text }}</span>
                  }
                </div>
              }
            </div>
          }
          @if (state().editor?.kind === 'input') {
            <input data-slot="data-grid-editor" autocomplete="off" [attr.type]="state().editor?.type" [attr.aria-label]="state().editor?.label" [attr.data-pinned]="state().editor?.pin ? '' : undefined" [style.--x]="state().editor?.x" [style.--y]="state().editor?.y" [style.--w]="state().editor?.w" />
          }
          @if (state().editor?.kind === 'choice') {
            <select data-slot="data-grid-editor" [attr.aria-label]="state().editor?.label" [style.--x]="state().editor?.x" [style.--y]="state().editor?.y" [style.--w]="state().editor?.w">
              @for (o of state().choices; track o.value) {
                <option [attr.value]="o.value">{{ o.label }}</option>
              }
            </select>
          }
        </div>
      </div>
      <footer data-slot="data-grid-foot">
        <span>{{ state().count }}</span>
        <p data-slot="data-grid-said" aria-live="polite">{{ state().said }}</p>
        <dl data-slot="data-grid-stats">
          @for (s of state().stats; track s.id) {
            <div><dt>{{ s.label }}</dt><dd>{{ s.value }}</dd></div>
          }
        </dl>
      </footer>
    </section>
  `,
})
export class DataGrid {
  readonly columns = input.required<GridColumn[]>()
  readonly rows = input.required<GridRow[]>()
  readonly rowKey = input<string>()
  readonly label = input<string>()
  readonly height = input<number>()
  readonly rowsChange = output<{ rows: GridRow[]; changes: GridChange[] }>()
  readonly sort = output<{ column: string | null; direction: 'ascending' | 'descending' | null }>()
  /** The class on <us-data-grid>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDataGrid({
    columns: [] as GridColumn[],
    rows: [] as GridRow[],
    rowKey: undefined,
    label: undefined,
    height: undefined,
    onRowsChange: (event) => this.rowsChange.emit(event),
    onSort: (event) => this.sort.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColumns(this.columns()))
    effect(() => this.controller.setRows(this.rows()))
    effect(() => this.controller.setRowKey(this.rowKey()))
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setHeight(this.height()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="data-grid"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'data-grid', controller: this.controller, agent: {'actions':{'sortBy':'Sort by a column: pass its id. Again reverses, a third time clears.','pin':'Pin or unpin a column at the left: pass its id.','setCell':'Set one cell: pass the row’s key, the column’s id and the value as text.','undo':'Take back the last change.','redo':'Do it again.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
