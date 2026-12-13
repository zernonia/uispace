// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PointWave } from '@registry-pro/angular/point-wave'

@Component({
  selector: 'demo-point-wave--colors',
  imports: [PointWave],
  template: `
    <us-point-wave [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Drop a ripple</strong></us-point-wave>
  `,
})
export class Example {

}
