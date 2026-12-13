// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DealsPipeline } from '@registry/angular/deals-pipeline'
import { useLog } from '../../components/angular/log'
import { deals } from '../items'

@Component({
  selector: 'demo-deals-pipeline',
  imports: [DealsPipeline],
  template: `
    <us-deals-pipeline [heading]="'Pipeline'" [subheading]="'Every open and won deal this quarter.'" [deals]="deals" (filter)="onFilter($event)"></us-deals-pipeline>
  `,
})
export class Example {
  protected readonly deals = deals
  protected readonly log = useLog()
  protected onFilter(e: any) {
    this.log(`Owner: ${e.owner}`)
  }
}
