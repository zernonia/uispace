// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Fireflies } from '@registry-pro/angular/fireflies'

@Component({
  selector: 'demo-fireflies--colors',
  imports: [Fireflies],
  template: `
    <uv-fireflies [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Gather them</strong></uv-fireflies>
  `,
})
export class Example {

}
