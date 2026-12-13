// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BarField } from '@registry-pro/angular/bar-field'

@Component({
  selector: 'demo-bar-field',
  imports: [BarField],
  template: `
    <us-bar-field><strong class="pro-label">Hold to jump</strong></us-bar-field>
  `,
})
export class Example {

}
