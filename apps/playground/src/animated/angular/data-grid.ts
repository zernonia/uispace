// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DataGrid } from '@registry/angular/data-grid'
import { useLog } from '../../components/angular/log'
import { orderColumns, manyOrders } from '../items'

@Component({
  selector: 'demo-data-grid',
  imports: [DataGrid],
  template: `
    <us-data-grid [columns]="orderColumns" [rows]="manyOrders" [label]="'Orders'" [height]="430" (rowsChange)="onRowsChange($event)" (sort)="onSort($event)"></us-data-grid>
  `,
})
export class Example {
  protected readonly orderColumns = orderColumns
  protected readonly manyOrders = manyOrders
  protected readonly log = useLog()
  protected onRowsChange(e: any) {
    this.log(`${e.changes.length} changed: ${e.changes[0].column} is now ${e.changes[0].to}`)
  }
  protected onSort(e: any) {
    this.log(e.column ? `Sorted by ${e.column}, ${e.direction}` : 'Back to the first order')
  }
}
