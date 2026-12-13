// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { TreemapChart } from '@registry/angular/treemap-chart'
import { bundleTree, shuffleTree, kilobytes, browsers } from '../items'

@Component({
  selector: 'demo-treemap-chart--flat',
  imports: [TreemapChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Browsers</small><b>11,820</b></span><span class="scene-range">Sessions, May</span></div>
      <div data-slot="stack">
        <us-treemap-chart [data]="data()" [label]="'Browsers'"></us-treemap-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shuffleTree(data()))">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly bundleTree = bundleTree
  protected readonly shuffleTree = shuffleTree
  protected readonly kilobytes = kilobytes
  protected readonly browsers = browsers
  protected readonly data = signal(browsers)
}
