// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CtaCountdown } from '@registry/angular/cta-countdown'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-cta-countdown--live',
  imports: [CtaCountdown],
  template: `
    <us-cta-countdown [title]="'uispace 2.0 launches soon'" [subtitle]="'Forty new blocks and a page builder. Get a reminder when it’s out.'" [until]="'2026-01-01'" [button]="'See what’s new'" (action)="onAction($event)"></us-cta-countdown>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onAction(e: any) {
    this.log(e.live ? 'Open the launch' : 'Reminder set')
  }
}
