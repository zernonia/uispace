// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Ocean } from '@registry-pro/angular/ocean'

@Component({
  selector: 'demo-ocean--slow',
  imports: [Ocean],
  template: `
    <us-ocean [speed]="0.3"><strong class="pro-label">Hold for a storm</strong></us-ocean>
  `,
})
export class Example {

}
