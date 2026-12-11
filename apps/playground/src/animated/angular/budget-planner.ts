// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BudgetPlanner } from '@registry/angular/budget-planner'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-budget-planner',
  imports: [BudgetPlanner],
  template: `
    <uv-budget-planner [heading]="'Plan your month'" [subheading]="'Slide the splits; the money follows.'" [income]="5400" (change)="onChange($event)"></uv-budget-planner>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`Needs ${e.needs}, wants ${e.wants}, savings ${e.savings}`)
  }
}
