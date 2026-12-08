// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BarField } from '@registry-pro/angular/bar-field'

@Component({
  selector: 'demo-bar-field--slow',
  imports: [BarField],
  template: `
    <uv-bar-field [speed]="0.3"><strong class="pro-label">Hold to jump</strong></uv-bar-field>
  `,
})
export class Example {

}
