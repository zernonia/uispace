// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CtaEmail } from '@registry/angular/cta-email'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-cta-email',
  imports: [CtaEmail],
  template: `
    <us-cta-email [title]="'Be first to see new blocks'" [subtitle]="'New components and blocks every month. No spam, unsubscribe any time.'" (subscribe)="onSubscribe($event)"></us-cta-email>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onSubscribe(e: any) {
    this.log(`Subscribed ${e.email}`)
  }
}
