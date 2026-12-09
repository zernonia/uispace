// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Tornado } from '@registry-pro/angular/tornado'

@Component({
  selector: 'demo-tornado--colors',
  imports: [Tornado],
  template: `
    <uv-tornado [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Steer the storm</strong></uv-tornado>
  `,
})
export class Example {

}
