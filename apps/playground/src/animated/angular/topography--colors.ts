// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Topography } from '@registry-pro/angular/topography'

@Component({
  selector: 'demo-topography--colors',
  imports: [Topography],
  template: `
    <uv-topography [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Raise a hill</strong></uv-topography>
  `,
})
export class Example {

}
