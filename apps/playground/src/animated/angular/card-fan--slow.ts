// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CardFan } from '@registry-pro/angular/card-fan'

@Component({
  selector: 'demo-card-fan--slow',
  imports: [CardFan],
  template: `
    <uv-card-fan [speed]="0.3"><strong class="pro-label">Pick a card</strong></uv-card-fan>
  `,
})
export class Example {

}
