// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CreditCard } from '@registry/angular/credit-card'

@Component({
  selector: 'demo-credit-card',
  imports: [CreditCard],
  template: `
    <uv-credit-card [number]="'4242 4242 4242 4242'" [name]="'Zernonia'" [expiry]="'12/29'" [cvc]="'314'"></uv-credit-card>
  `,
})
export class Example {

}
