// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DataTable } from '@registry/angular/data-table'
import { useLog } from '../../components/angular/log'
import { tableColumns, tableRows } from '../items'

@Component({
  selector: 'demo-data-table--two-columns',
  imports: [DataTable],
  template: `
    <us-data-table [columns]="tableColumns.slice(0, 2)" [rows]="tableRows" (sort)="onSort($event)"></us-data-table>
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
