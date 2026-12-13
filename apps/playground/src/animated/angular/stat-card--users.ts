// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { StatCard } from '@registry/angular/stat-card'

@Component({
  selector: 'demo-stat-card--users',
  imports: [StatCard],
  template: `
    <us-stat-card [label]="'Active users'" [value]="12840" [previous]="13310" [format]="'number'" [points]="[13.4, 13.6, 13.3, 13.1, 13.2, 12.9, 12.8]" [period]="'vs last week'"></us-stat-card>
  `,
})
export class Example {

}
