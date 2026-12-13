// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BarList } from '@registry/angular/bar-list'
import { topPages, plansRevenue, money } from '../items'

@Component({
  selector: 'demo-bar-list--money',
  imports: [BarList],
  template: `
    <div class="demo-scene scene-chart scene-chart-narrow">
      <div class="scene-chart-head"><span><small>Top pages</small><b>45,890</b></span><em class="scene-delta">↑ 6.3%</em><span class="scene-range">Last 30 days</span></div>
      <us-bar-list [data]="plansRevenue" [valueLabel]="'revenue'" [format]="money"></us-bar-list>
    </div>
  `,
})
export class Example {
  protected readonly topPages = topPages
  protected readonly plansRevenue = plansRevenue
  protected readonly money = money
}
