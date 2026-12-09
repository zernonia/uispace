// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { useLog } from '../../components/angular/log'
import { newsletterColumns } from '../items'

@Component({
  selector: 'demo-footer-newsletter',
  imports: [FooterNewsletter],
  template: `
    <uv-footer-newsletter [brand]="'uiverse'" [tagline]="'Motion-first components for every framework.'" [columns]="newsletterColumns" [note]="'Made in Kuala Lumpur'" (subscribe)="onSubscribe($event)" (navigate)="onNavigate($event)"></uv-footer-newsletter>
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
