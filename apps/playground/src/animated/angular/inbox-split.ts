// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { InboxSplit } from '@registry/angular/inbox-split'
import { useLog } from '../../components/angular/log'
import { mails } from '../items'

@Component({
  selector: 'demo-inbox-split',
  imports: [InboxSplit],
  template: `
    <us-inbox-split [mails]="mails" (archive)="onArchive($event)" (reply)="onReply($event)"></us-inbox-split>
  `,
})
export class Example {
  protected readonly mails = mails
  protected readonly log = useLog()
  protected onArchive(e: any) {
    this.log(`Archived ${e.id}`)
  }
  protected onReply(e: any) {
    this.log(`Reply to ${e.id}`)
  }
}
