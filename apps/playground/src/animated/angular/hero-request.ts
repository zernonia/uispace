// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HeroRequest } from '@registry/angular/hero-request'
import { useLog } from '../../components/angular/log'
import { requestSamples, requestCases } from '../items'

@Component({
  selector: 'demo-hero-request',
  imports: [HeroRequest],
  template: `
    <us-hero-request [heading]="'Send it once. It arrives.'" [subheading]="'One endpoint for WhatsApp, SMS, email and push. If one channel can’t reach someone, the next one does.'" [primary]="'Get API keys'" [secondary]="'Read the docs'" [note]="'1,000 messages free every month. No card.'" [samples]="requestSamples" [cases]="requestCases" [sender]="'Corner Bakery'" [message]="'Your order is ready. Show 4829 at the counter.'" (action)="onAction($event)" (send)="onSend($event)"></us-hero-request>
  `,
})
export class Example {
  protected readonly requestSamples = requestSamples
  protected readonly requestCases = requestCases
  protected readonly log = useLog()
  protected onAction(e: any) {
    this.log(`Clicked ${e.action}`)
  }
  protected onSend(e: any) {
    this.log(`Sent to ${e.id}`)
  }
}
