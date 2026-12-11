// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { RevenueMix } from '@registry/angular/revenue-mix'
import { useLog } from '../../components/angular/log'
import { mixViews } from '../items'

@Component({
  selector: 'demo-revenue-mix',
  imports: [RevenueMix],
  template: `
    <uv-revenue-mix [heading]="'Where the money comes from'" [subheading]="'Switch between products and regions.'" [views]="mixViews" (viewChange)="onViewChange($event)"></uv-revenue-mix>
  `,
})
export class Example {
  protected readonly mixViews = mixViews
  protected readonly log = useLog()
  protected onViewChange(e: any) {
    this.log(`View: ${e.view}`)
  }
}
