// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Sparkline } from '@registry/angular/sparkline'
import { sparkSets } from '../items'

@Component({
  selector: 'demo-sparkline--down',
  imports: [Sparkline],
  template: `
    <div class="demo-scene scene-kpi">
      <span class="scene-who"><small>Open rate</small><b class="scene-big">24%</b><em class="scene-delta" data-down="">↓ 40%</em></span>
      <us-sparkline [data]="sparkSets[1]" [label]="'Open rate'"></us-sparkline>
    </div>
  `,
})
export class Example {
  protected readonly sparkSets = sparkSets
}
