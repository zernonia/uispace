// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { BarChart } from '@registry/angular/bar-chart'
import { monthly, shuffle } from '../items'

@Component({
  selector: 'demo-bar-chart--money',
  imports: [BarChart],
  template: `
    <div data-slot="stack">
      <uv-bar-chart [data]="data()" [format]="{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }"></uv-bar-chart>
      <div data-slot="controls"><button type="button" (click)="data.set(shuffle(data()))">New data</button></div>
    </div>
  `,
})
export class Example {
  protected readonly monthly = monthly
  protected readonly shuffle = shuffle
  protected readonly data = signal(monthly)
}
