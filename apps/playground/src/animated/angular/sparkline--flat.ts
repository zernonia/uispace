// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Sparkline } from '@registry/angular/sparkline'
import { sparkSets } from '../items'

@Component({
  selector: 'demo-sparkline--flat',
  imports: [Sparkline],
  template: `
    <div class="demo-scene scene-kpi">
      <span class="scene-who"><small>Response time</small><b class="scene-big">200 ms</b><em class="scene-delta" data-flat="">Steady</em></span>
      <us-sparkline [data]="sparkSets[2]" [label]="'Response time'" [tone]="'neutral'"></us-sparkline>
    </div>
  `,
})
export class Example {
  protected readonly sparkSets = sparkSets
}
