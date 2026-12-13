// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { GodRays } from '@registry-pro/angular/god-rays'

@Component({
  selector: 'demo-god-rays--colors',
  imports: [GodRays],
  template: `
    <us-god-rays [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Move the light</strong></us-god-rays>
  `,
})
export class Example {

}
