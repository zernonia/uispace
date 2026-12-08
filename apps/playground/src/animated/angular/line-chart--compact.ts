// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { LineChart } from '@registry/angular/line-chart'
import { visitors, shuffle } from '../items'

@Component({
  selector: 'demo-line-chart--compact',
  imports: [LineChart],
  template: `
    <div data-slot="stack">
      <uv-line-chart [data]="data()" [format]="{ notation: 'compact' }"></uv-line-chart>
      <div data-slot="controls"><button type="button" (click)="data.set(shuffle(data()))">New data</button></div>
    </div>
  `,
})
export class Example {
  protected readonly visitors = visitors
  protected readonly shuffle = shuffle
  protected readonly data = signal(visitors)
}
