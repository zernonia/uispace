// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Fireflies } from '@registry/angular/fireflies'

@Component({
  selector: 'demo-fireflies--colors',
  imports: [Fireflies],
  template: `
    <us-fireflies [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="scene-label">Gather them</strong></us-fireflies>
  `,
})
export class Example {

}
