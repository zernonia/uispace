// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Ocean } from '@registry-pro/angular/ocean'

@Component({
  selector: 'demo-ocean--slow',
  imports: [Ocean],
  template: `
    <uv-ocean [speed]="0.3"><strong class="pro-label">Hold for a storm</strong></uv-ocean>
  `,
})
export class Example {

}
