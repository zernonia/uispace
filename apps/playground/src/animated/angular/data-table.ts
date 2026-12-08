// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DataTable } from '@registry/angular/data-table'
import { useLog } from '../../components/angular/log'
import { tableColumns, tableRows } from '../items'

@Component({
  selector: 'demo-data-table',
  imports: [DataTable],
  template: `
    <uv-data-table [columns]="tableColumns" [rows]="tableRows" (sort)="onSort($event)"></uv-data-table>
  `,
})
export class Example {
  protected readonly tableColumns = tableColumns
  protected readonly tableRows = tableRows
  protected readonly log = useLog()
  protected onSort(e: any) {
    this.log(e.key ? `Sorted by ${e.key}, ${e.direction}` : 'Unsorted')
  }
}
