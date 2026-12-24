// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { NotificationBell } from '@registry/angular/notification-bell'
import { useLog } from '../../components/angular/log'
import { notices, pushNotice } from '../items'

@Component({
  selector: 'demo-notification-bell--empty',
  imports: [NotificationBell],
  template: `
    <div class="demo-scene scene-bar scene-bell">
      <b class="scene-brand"><i></i>Northwind</b><nav class="scene-nav"><span>Trips</span><span>Inbox</span><span>Saved</span></nav>
      <div data-slot="stack">
        <us-notification-bell [items]="items()" (open)="onOpen($event)"></us-notification-bell>
        <div data-slot="controls"><button type="button" (click)="items.set(pushNotice(items()))">Something new</button></div>
      </div>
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
