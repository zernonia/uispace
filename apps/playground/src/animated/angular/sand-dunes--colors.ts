// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SandDunes } from '@registry/angular/sand-dunes'

@Component({
  selector: 'demo-sand-dunes--colors',
  imports: [SandDunes],
  template: `
    <us-sand-dunes [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="scene-label">Cross the dunes</strong></us-sand-dunes>
  `,
})
export class Example {

}
