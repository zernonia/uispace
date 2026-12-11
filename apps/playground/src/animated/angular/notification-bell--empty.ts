// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { NotificationBell } from '@registry/angular/notification-bell'
import { useLog } from '../../components/angular/log'
import { notices, pushNotice } from '../items'

@Component({
  selector: 'demo-notification-bell--empty',
  imports: [NotificationBell],
  template: `
    <div data-slot="stack">
      <uv-notification-bell [items]="items()" (open)="onOpen($event)"></uv-notification-bell>
      <div data-slot="controls"><button type="button" (click)="items.set(pushNotice(items()))">Something new</button></div>
    </div>
  `,
})
export class Example {
  protected readonly notices = notices
  protected readonly pushNotice = pushNotice
  protected readonly items = signal([])
  protected readonly log = useLog()
  protected onOpen(e: any) {
    this.log(`Opened ${e.id}`)
  }
}
