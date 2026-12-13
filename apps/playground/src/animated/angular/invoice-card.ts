// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { InvoiceCard } from '@registry/angular/invoice-card'
import { useLog } from '../../components/angular/log'
import { invoiceLines } from '../items'

@Component({
  selector: 'demo-invoice-card',
  imports: [InvoiceCard],
  template: `
    <us-invoice-card [heading]="'Invoice'" [subheading]="''" [number]="'INV-1042'" [client]="'Northwind Ltd'" [due]="'Jan 15'" [lines]="invoiceLines" (paid)="onPaid($event)"></us-invoice-card>
  `,
})
export class Example {
  protected readonly invoiceLines = invoiceLines
  protected readonly log = useLog()
  protected onPaid(e: any) {
    this.log(`Paid ${e.number}`)
  }
}
