// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Ferrofluid } from '@registry-pro/angular/ferrofluid'

@Component({
  selector: 'demo-ferrofluid--colors',
  imports: [Ferrofluid],
  template: `
    <uv-ferrofluid [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Bring the magnet</strong></uv-ferrofluid>
  `,
})
export class Example {

}
