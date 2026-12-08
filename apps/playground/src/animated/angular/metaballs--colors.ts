// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Metaballs } from '@registry-pro/angular/metaballs'

@Component({
  selector: 'demo-metaballs--colors',
  imports: [Metaballs],
  template: `
    <uv-metaballs [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Move through me</strong></uv-metaballs>
  `,
})
export class Example {

}
