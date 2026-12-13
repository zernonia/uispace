// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Truchet } from '@registry-pro/angular/truchet'

@Component({
  selector: 'demo-truchet--colors',
  imports: [Truchet],
  template: `
    <us-truchet [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Rewire the maze</strong></us-truchet>
  `,
})
export class Example {

}
