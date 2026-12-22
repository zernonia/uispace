// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BarList } from '@registry/angular/bar-list'
import { topPages, plansRevenue, money } from '../items'

@Component({
  selector: 'demo-bar-list--money',
  imports: [BarList],
  template: `
    <div class="demo-scene scene-chart scene-chart-narrow">
      <div class="scene-chart-head"><span><small>Revenue by plan</small><b>$43,300</b></span><span class="scene-range">This month</span></div>
      <us-bar-list [data]="plansRevenue" [valueLabel]="'revenue'" [format]="money"></us-bar-list>
    </div>
  `,
})
export class Example {
  protected readonly topPages = topPages
  protected readonly plansRevenue = plansRevenue
  protected readonly money = money
}
