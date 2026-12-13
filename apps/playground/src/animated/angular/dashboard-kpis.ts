// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DashboardKpis } from '@registry/angular/dashboard-kpis'
import { kpis } from '../items'

@Component({
  selector: 'demo-dashboard-kpis',
  imports: [DashboardKpis],
  template: `
    <us-dashboard-kpis [items]="kpis"></us-dashboard-kpis>
  `,
})
export class Example {
  protected readonly kpis = kpis
}
