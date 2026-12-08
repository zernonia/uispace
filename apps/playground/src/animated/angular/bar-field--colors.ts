// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BarField } from '@registry-pro/angular/bar-field'

@Component({
  selector: 'demo-bar-field--colors',
  imports: [BarField],
  template: `
    <uv-bar-field [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Hold to jump</strong></uv-bar-field>
  `,
})
export class Example {

}
