// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Keycaps } from '@registry-pro/angular/keycaps'

@Component({
  selector: 'demo-keycaps--colors',
  imports: [Keycaps],
  template: `
    <uv-keycaps [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Type something</strong></uv-keycaps>
  `,
})
export class Example {

}
