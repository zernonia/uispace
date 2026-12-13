// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PricingCompare } from '@registry/angular/pricing-compare'
import { comparePlans, compareRows } from '../items'

@Component({
  selector: 'demo-pricing-compare',
  imports: [PricingCompare],
  template: `
    <us-pricing-compare [title]="'Compare plans'" [plans]="comparePlans" [rows]="compareRows"></us-pricing-compare>
  `,
})
export class Example {
  protected readonly comparePlans = comparePlans
  protected readonly compareRows = compareRows
}
