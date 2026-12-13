// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SandDunes } from '@registry/angular/sand-dunes'

@Component({
  selector: 'demo-sand-dunes--slow',
  imports: [SandDunes],
  template: `
    <us-sand-dunes [speed]="0.3"><strong class="scene-label">Cross the dunes</strong></us-sand-dunes>
  `,
})
export class Example {

}
