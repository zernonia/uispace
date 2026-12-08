// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Topography } from '@registry-pro/angular/topography'

@Component({
  selector: 'demo-topography--slow',
  imports: [Topography],
  template: `
    <uv-topography [speed]="0.3"><strong class="pro-label">Raise a hill</strong></uv-topography>
  `,
})
export class Example {

}
