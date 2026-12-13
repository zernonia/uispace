// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { StatsCards } from '@registry/angular/stats-cards'
import { statCards } from '../items'

@Component({
  selector: 'demo-stats-cards',
  imports: [StatsCards],
  template: `
    <us-stats-cards [items]="statCards"></us-stats-cards>
  `,
})
export class Example {
  protected readonly statCards = statCards
}
