// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Ferrofluid } from '@registry-pro/angular/ferrofluid'

@Component({
  selector: 'demo-ferrofluid--slow',
  imports: [Ferrofluid],
  template: `
    <uv-ferrofluid [speed]="0.3"><strong class="pro-label">Bring the magnet</strong></uv-ferrofluid>
  `,
})
export class Example {

}
