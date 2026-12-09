// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { StatusPage } from '@registry/angular/status-page'
import { useLog } from '../../components/angular/log'
import { statusComponents, incidents } from '../items'

@Component({
  selector: 'demo-status-page',
  imports: [StatusPage],
  template: `
    <uv-status-page [brand]="'uiverse'" [components]="statusComponents" [incidents]="incidents" (subscribe)="onSubscribe($event)"></uv-status-page>
  `,
})
export class Example {
  protected readonly statusComponents = statusComponents
  protected readonly incidents = incidents
  protected readonly log = useLog()
  protected onSubscribe(e: any) {
    this.log('Subscribed')
  }
}
