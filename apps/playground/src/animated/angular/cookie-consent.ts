// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CookieConsent } from '@registry/angular/cookie-consent'
import { useLog } from '../../components/angular/log'
import { cookieKinds } from '../items'

@Component({
  selector: 'demo-cookie-consent',
  imports: [CookieConsent],
  template: `
    <us-cookie-consent [title]="'We use cookies'" [text]="'Some keep the site working; others help us understand what people use. You choose which.'" [kinds]="cookieKinds" (decide)="onDecide($event)"></us-cookie-consent>
  `,
})
export class Example {
  protected readonly cookieKinds = cookieKinds
  protected readonly log = useLog()
  protected onDecide(e: any) {
    this.log(`Accepted ${e.accepted.join(", ") || "none"}`)
  }
}
