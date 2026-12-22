// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HeroCalendar } from '@registry/angular/hero-calendar'
import { useLog } from '../../components/angular/log'
import { weekEvents, weekInvites } from '../items'

@Component({
  selector: 'demo-hero-calendar',
  imports: [HeroCalendar],
  template: `
    <us-hero-calendar [heading]="'A calendar that protects your time'" [subheading]="'Mark the hours you need to think. Meetings go around them, and everyone hears why.'" [button]="'Get notified'" [note]="'One email, the minute it’s live.'" [days]="['Mon', 'Tue', 'Wed', 'Thu', 'Fri']" [events]="weekEvents" [invites]="weekInvites" [invite]="'Send it a meeting'" [hint]="'Drag a meeting onto a focus block.'" [moved]="'{title} moved to {when}. {who} knows why.'" (subscribe)="onSubscribe($event)" (move)="onMove($event)"></us-hero-calendar>
  `,
})
export class Example {
  protected readonly weekEvents = weekEvents
  protected readonly weekInvites = weekInvites
  protected readonly log = useLog()
  protected onSubscribe(e: any) {
    this.log(`Subscribed ${e.email}`)
  }
  protected onMove(e: any) {
    this.log(`Moved ${e.id}`)
  }
}
