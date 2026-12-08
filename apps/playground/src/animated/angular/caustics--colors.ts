// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Caustics } from '@registry-pro/angular/caustics'

@Component({
  selector: 'demo-caustics--colors',
  imports: [Caustics],
  template: `
    <uv-caustics [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Drag a ripple</strong></uv-caustics>
  `,
})
export class Example {

}
