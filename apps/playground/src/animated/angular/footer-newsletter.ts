// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { useLog } from '../../components/angular/log'
import { newsletterColumns } from '../items'

@Component({
  selector: 'demo-footer-newsletter',
  imports: [FooterNewsletter],
  template: `
    <us-footer-newsletter [brand]="'uispace'" [tagline]="'Motion-first components for every framework.'" [columns]="newsletterColumns" [note]="'Made in Kuala Lumpur'" [heading]="'Get the monthly drop'" [text]="'New components, blocks and the stories behind them. One email a month.'" (subscribe)="onSubscribe($event)" (navigate)="onNavigate($event)"></us-footer-newsletter>
  `,
})
export class Example {
  protected readonly newsletterColumns = newsletterColumns
  protected readonly log = useLog()
  protected onSubscribe(e: any) {
    this.log(`Subscribed ${e.email}`)
  }
  protected onNavigate(e: any) {
    this.log(`Go to ${e.label}`)
  }
}
