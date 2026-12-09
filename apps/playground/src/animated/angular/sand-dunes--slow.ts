// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SandDunes } from '@registry-pro/angular/sand-dunes'

@Component({
  selector: 'demo-sand-dunes--slow',
  imports: [SandDunes],
  template: `
    <uv-sand-dunes [speed]="0.3"><strong class="pro-label">Cross the dunes</strong></uv-sand-dunes>
  `,
})
export class Example {

}
