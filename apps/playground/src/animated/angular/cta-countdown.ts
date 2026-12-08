// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CtaCountdown } from '@registry/angular/cta-countdown'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-cta-countdown',
  imports: [CtaCountdown],
  template: `
    <uv-cta-countdown [title]="'uiverse Pro 2.0 launches soon'" [subtitle]="'Forty new WebGL scenes and a block builder. Get a reminder when it’s out.'" [until]="Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4" (action)="onAction($event)"></uv-cta-countdown>
  `,
})
export class Example {
  protected readonly Date = Date
  protected readonly log = useLog()
  protected onAction(e: any) {
    this.log(e.live ? 'Open the launch' : 'Reminder set')
  }
}
