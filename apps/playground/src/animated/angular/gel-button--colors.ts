// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { GelButton } from '@registry-pro/angular/gel-button'

@Component({
  selector: 'demo-gel-button--colors',
  imports: [GelButton],
  template: `
    <uv-gel-button [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Press me</strong></uv-gel-button>
  `,
})
export class Example {

}
