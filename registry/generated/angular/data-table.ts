// Generated from registry/data-table/data-table.spec.mjs: edit the spec, then run `pnpm generate`.
// A table sortable by any column (again to reverse, again to clear); rows glide to their new places.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createDataTable, type TableColumn, type TableRow } from '@uispace/core/data-table'

@Component({
  selector: 'us-data-table',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="data-table" data-us [attr.class]="hostClass()">
      <table data-slot="table">
        <thead>
          <tr>
            @for (head of state().heads; track head.key) {
              <th scope="col" [attr.aria-sort]="head.sortable ? head.sort : undefined" [attr.data-align]="head.align">
                @if (head.sortable) {
                  <button type="button" data-slot="data-table-sort" [attr.data-sort]="head.sort" (click)="controller.sort(head.key)">
                    {{ head.label }}
                    <span data-slot="data-table-sort-icon" aria-hidden="true"></span>
                  </button>
                } @else {
                  <span>{{ head.label }}</span>
                }
              </th>
            }
          </tr>
        </thead>
        <tbody>
          @for (line of state().lines; track line.id) {
            <tr [attr.data-id]="line.id">
              @for (cell of line.cells; track cell.key) {
                <td [attr.data-align]="cell.align">{{ cell.text }}</td>
              }
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class DataTable {
  readonly columns = input.required<TableColumn[]>()
  readonly rows = input.required<TableRow[]>()
  readonly sort = output<{ key: string | null; direction: 'ascending' | 'descending' | null }>()
  /** The class on <us-data-table>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDataTable({
    columns: [] as TableColumn[],
    rows: [] as TableRow[],
    onSort: (event) => this.sort.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColumns(this.columns()))
    effect(() => this.controller.setRows(this.rows()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="data-table"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'data-table', controller: this.controller, agent: {'actions':{'sort':'Sort by a column: pass its key. Again reverses, a third time clears.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
