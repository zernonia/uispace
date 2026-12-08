// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Fireflies } from '@registry-pro/angular/fireflies'

@Component({
  selector: 'demo-fireflies--slow',
  imports: [Fireflies],
  template: `
    <uv-fireflies [speed]="0.3"><strong class="pro-label">Gather them</strong></uv-fireflies>
  `,
})
export class Example {

}
