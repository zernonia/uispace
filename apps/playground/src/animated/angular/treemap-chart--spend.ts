// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { TreemapChart } from '@registry/angular/treemap-chart'
import { bundleTree, shuffleTree, kilobytes, spendTree, usdCompact } from '../items'

@Component({
  selector: 'demo-treemap-chart--spend',
  imports: [TreemapChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Spend by team</small><b>$1.94M</b></span><span class="scene-range">Click a tile to open it</span></div>
      <div data-slot="stack">
        <uv-treemap-chart [data]="data()" [label]="'Spend'" [format]="usdCompact"></uv-treemap-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shuffleTree(data()))">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly bundleTree = bundleTree
  protected readonly shuffleTree = shuffleTree
  protected readonly kilobytes = kilobytes
  protected readonly spendTree = spendTree
  protected readonly usdCompact = usdCompact
  protected readonly data = signal(spendTree)
}
