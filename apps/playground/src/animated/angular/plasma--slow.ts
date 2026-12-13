// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Plasma } from '@registry-pro/angular/plasma'

@Component({
  selector: 'demo-plasma--slow',
  imports: [Plasma],
  template: `
    <us-plasma [speed]="0.3"><strong class="pro-label">Stir the plasma</strong></us-plasma>
  `,
})
export class Example {

}
