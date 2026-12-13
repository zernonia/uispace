// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CreditCard } from '@registry/angular/credit-card'

@Component({
  selector: 'demo-credit-card--mastercard',
  imports: [CreditCard],
  template: `
    <us-credit-card [number]="'5555 5555 5555 4444'" [name]="'Ada Lovelace'" [expiry]="'03/28'" [cvc]="'314'"></us-credit-card>
  `,
})
export class Example {

}
