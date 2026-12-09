// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SandDunes } from '@registry-pro/angular/sand-dunes'

@Component({
  selector: 'demo-sand-dunes--colors',
  imports: [SandDunes],
  template: `
    <uv-sand-dunes [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Cross the dunes</strong></uv-sand-dunes>
  `,
})
export class Example {

}
