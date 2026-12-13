// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NotificationList } from '@registry/angular/notification-list'
import { useLog } from '../../components/angular/log'
import { notices } from '../items'

@Component({
  selector: 'demo-notification-list--inbox',
  imports: [NotificationList],
  template: `
    <us-notification-list [items]="notices.slice(0, 2)" [heading]="'Inbox'" (open)="onOpen($event)" (dismiss)="onDismiss($event)"></us-notification-list>
  `,
})
export class Example {
  protected readonly notices = notices
  protected readonly log = useLog()
  protected onOpen(e: any) {
    this.log(`Opened ${e.id}`)
  }
  protected onDismiss(e: any) {
    this.log(`Dismissed ${e.id}`)
  }
}
