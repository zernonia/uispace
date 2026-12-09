// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Hourglass } from '@registry-pro/angular/hourglass'

@Component({
  selector: 'demo-hourglass--colors',
  imports: [Hourglass],
  template: `
    <uv-hourglass [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Flip time</strong></uv-hourglass>
  `,
})
export class Example {

}
