// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Topography } from '@registry/angular/topography'

@Component({
  selector: 'demo-topography--slow',
  imports: [Topography],
  template: `
    <us-topography [speed]="0.3"><strong class="scene-label">Raise a hill</strong></us-topography>
  `,
})
export class Example {

}
