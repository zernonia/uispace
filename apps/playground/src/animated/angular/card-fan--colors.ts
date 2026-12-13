// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CardFan } from '@registry-pro/angular/card-fan'

@Component({
  selector: 'demo-card-fan--colors',
  imports: [CardFan],
  template: `
    <us-card-fan [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Pick a card</strong></us-card-fan>
  `,
})
export class Example {

}
