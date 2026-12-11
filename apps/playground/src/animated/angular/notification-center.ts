// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NotificationCenter } from '@registry/angular/notification-center'
import { useLog } from '../../components/angular/log'
import { notices, settings } from '../items'

@Component({
  selector: 'demo-notification-center',
  imports: [NotificationCenter],
  template: `
    <uv-notification-center [heading]="'Inbox'" [subheading]="'What happened while you were away.'" [items]="notices" [groups]="settings" (open)="onOpen($event)"></uv-notification-center>
  `,
})
export class Example {
  protected readonly notices = notices
  protected readonly settings = settings
  protected readonly log = useLog()
  protected onOpen(e: any) {
    this.log(`Opened ${e.id}`)
  }
}
