// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HeroProduct } from '@registry/angular/hero-product'
import { useLog } from '../../components/angular/log'
import { ledgerApp } from '../items'

@Component({
  selector: 'demo-hero-product',
  imports: [HeroProduct],
  template: `
    <us-hero-product [badge]="'Invoices now chase themselves'" [title]="'Get paid before the coffee gets cold'" [highlight]="'coffee gets cold'" [subtitle]="'Tally sends the invoice, nudges the client on day three and reconciles the payment, so the studio can get back to the work.'" [primary]="'Start a free month'" [secondary]="'See it in 90 seconds'" [note]="'No card. Cancel by deleting your account.'" [app]="ledgerApp" (action)="onAction($event)"></us-hero-product>
  `,
})
export class Example {
  protected readonly ledgerApp = ledgerApp
  protected readonly log = useLog()
  protected onAction(e: any) {
    this.log(`Clicked ${e.action}`)
  }
}
