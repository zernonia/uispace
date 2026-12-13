// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BentoProduct } from '@registry/angular/bento-product'
import { ledgerBento } from '../items'

@Component({
  selector: 'demo-bento-product',
  imports: [BentoProduct],
  template: `
    <us-bento-product [eyebrow]="'Why studios switch'" [title]="'Less admin. Same invoices, fewer emails.'" [cards]="ledgerBento"></us-bento-product>
  `,
})
export class Example {
  protected readonly ledgerBento = ledgerBento
}
