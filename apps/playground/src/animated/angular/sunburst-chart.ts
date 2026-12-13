// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { SunburstChart } from '@registry/angular/sunburst-chart'
import { spendTree, shuffleTree, usdCompact } from '../items'

@Component({
  selector: 'demo-sunburst-chart',
  imports: [SunburstChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Spend by team</small><b>$1.94M</b></span><span class="scene-range">Click a ring to open it</span></div>
      <div data-slot="stack">
        <us-sunburst-chart [data]="data()" [label]="'All spend'" [format]="usdCompact"></us-sunburst-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shuffleTree(data()))">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly spendTree = spendTree
  protected readonly shuffleTree = shuffleTree
  protected readonly usdCompact = usdCompact
  protected readonly data = signal(spendTree)
}
