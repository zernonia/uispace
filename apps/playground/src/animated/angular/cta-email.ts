// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CtaEmail } from '@registry/angular/cta-email'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-cta-email',
  imports: [CtaEmail],
  template: `
    <uv-cta-email [title]="'Be first to try uiverse Pro'" [subtitle]="'New WebGL scenes and blocks every month. No spam, unsubscribe any time.'" (subscribe)="onSubscribe($event)"></uv-cta-email>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onSubscribe(e: any) {
    this.log(`Subscribed ${e.email}`)
  }
}
