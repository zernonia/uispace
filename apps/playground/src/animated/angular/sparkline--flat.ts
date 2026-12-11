// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Sparkline } from '@registry/angular/sparkline'
import { sparkSets } from '../items'

@Component({
  selector: 'demo-sparkline--flat',
  imports: [Sparkline],
  template: `
    <div class="demo-scene scene-kpi">
      <span class="scene-who"><small>Signups this week</small><b class="scene-big">1,284</b><em class="scene-delta">↑ 18%</em></span>
      <uv-sparkline [data]="sparkSets[2]" [label]="'Response time'" [tone]="'neutral'"></uv-sparkline>
    </div>
  `,
})
export class Example {
  protected readonly sparkSets = sparkSets
}
