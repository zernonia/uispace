// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CreditCard } from '@registry/angular/credit-card'

@Component({
  selector: 'demo-credit-card--amex',
  imports: [CreditCard],
  template: `
    <us-credit-card [number]="'3782 822463 10005'" [name]="'Ada Lovelace'" [expiry]="'08/28'" [cvc]="'314'"></us-credit-card>
  `,
})
export class Example {

}
