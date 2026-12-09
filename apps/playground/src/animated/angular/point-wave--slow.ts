// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PointWave } from '@registry-pro/angular/point-wave'

@Component({
  selector: 'demo-point-wave--slow',
  imports: [PointWave],
  template: `
    <uv-point-wave [speed]="0.3"><strong class="pro-label">Drop a ripple</strong></uv-point-wave>
  `,
})
export class Example {

}
