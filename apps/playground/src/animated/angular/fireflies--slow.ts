// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Fireflies } from '@registry/angular/fireflies'

@Component({
  selector: 'demo-fireflies--slow',
  imports: [Fireflies],
  template: `
    <us-fireflies [speed]="0.3"><strong class="scene-label">Gather them</strong></us-fireflies>
  `,
})
export class Example {

}
