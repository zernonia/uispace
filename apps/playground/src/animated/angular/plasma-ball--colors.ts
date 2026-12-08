// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PlasmaBall } from '@registry-pro/angular/plasma-ball'

@Component({
  selector: 'demo-plasma-ball--colors',
  imports: [PlasmaBall],
  template: `
    <uv-plasma-ball [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Touch the glass</strong></uv-plasma-ball>
  `,
})
export class Example {

}
