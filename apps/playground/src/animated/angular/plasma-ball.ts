// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PlasmaBall } from '@registry-pro/angular/plasma-ball'

@Component({
  selector: 'demo-plasma-ball',
  imports: [PlasmaBall],
  template: `
    <us-plasma-ball><strong class="pro-label">Touch the glass</strong></us-plasma-ball>
  `,
})
export class Example {

}
