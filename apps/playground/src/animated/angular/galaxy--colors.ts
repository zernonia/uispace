// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Galaxy } from '@registry/angular/galaxy'

@Component({
  selector: 'demo-galaxy--colors',
  imports: [Galaxy],
  template: `
    <us-galaxy [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="scene-label">Tilt the disc</strong></us-galaxy>
  `,
})
export class Example {

}
