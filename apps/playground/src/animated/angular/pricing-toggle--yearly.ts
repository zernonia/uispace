// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PricingToggle } from '@registry/angular/pricing-toggle'
import { useLog } from '../../components/angular/log'
import { plans } from '../items'

@Component({
  selector: 'demo-pricing-toggle--yearly',
  imports: [PricingToggle],
  template: `
    <uv-pricing-toggle [title]="'Simple pricing'" [subtitle]="'Start free. Upgrade when your team grows.'" [plans]="plans" [yearly]="true" [currency]="'EUR'" (select)="onSelect($event)"></uv-pricing-toggle>
  `,
})
export class Example {
  protected readonly plans = plans
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Chose ${e.plan}, ${e.yearly ? "yearly" : "monthly"}`)
  }
}
