// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Plasma } from '@registry-pro/angular/plasma'

@Component({
  selector: 'demo-plasma--colors',
  imports: [Plasma],
  template: `
    <uv-plasma [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Stir the plasma</strong></uv-plasma>
  `,
})
export class Example {

}
