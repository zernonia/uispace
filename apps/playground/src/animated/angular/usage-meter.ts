// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { UsageMeter } from '@registry/angular/usage-meter'
import { useLog } from '../../components/angular/log'
import { usage } from '../items'

@Component({
  selector: 'demo-usage-meter',
  imports: [UsageMeter],
  template: `
    <uv-usage-meter [items]="usage" [plan]="'Pro plan'" [resets]="'Resets in 9 days'" (upgrade)="onUpgrade($event)"></uv-usage-meter>
  `,
})
export class Example {
  protected readonly usage = usage
  protected readonly log = useLog()
  protected onUpgrade(e: any) {
    this.log('Upgrade clicked')
  }
}
