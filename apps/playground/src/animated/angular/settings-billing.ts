// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SettingsBilling } from '@registry/angular/settings-billing'
import { useLog } from '../../components/angular/log'
import { billingPlans, invoices } from '../items'

@Component({
  selector: 'demo-settings-billing',
  imports: [SettingsBilling],
  template: `
    <uv-settings-billing [plans]="billingPlans" [plan]="'pro'" [card]="{ brand: 'Visa', last4: '4417', expires: '08/28' }" [invoices]="invoices" [renews]="'Jan 9, 2027'" (changePlan)="onChangePlan($event)" (download)="onDownload($event)"></uv-settings-billing>
  `,
})
export class Example {
  protected readonly billingPlans = billingPlans
  protected readonly invoices = invoices
  protected readonly log = useLog()
  protected onChangePlan(e: any) {
    this.log(`Switched to ${e.id}`)
  }
  protected onDownload(e: any) {
    this.log(`Downloading ${e.id}`)
  }
}
