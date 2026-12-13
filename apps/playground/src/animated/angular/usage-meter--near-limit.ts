// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { UsageMeter } from '@registry/angular/usage-meter'
import { useLog } from '../../components/angular/log'
import { usage, usageHigh } from '../items'

@Component({
  selector: 'demo-usage-meter--near-limit',
  imports: [UsageMeter],
  template: `
    <us-usage-meter [items]="usageHigh" [plan]="'Free plan'" [resets]="'Resets in 2 days'" (upgrade)="onUpgrade($event)"></us-usage-meter>
  `,
})
export class Example {
  protected readonly usage = usage
  protected readonly usageHigh = usageHigh
  protected readonly log = useLog()
  protected onUpgrade(e: any) {
    this.log('Upgrade clicked')
  }
}
