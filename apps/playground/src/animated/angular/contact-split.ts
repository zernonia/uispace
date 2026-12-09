// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ContactSplit } from '@registry/angular/contact-split'
import { useLog } from '../../components/angular/log'
import { contactWays } from '../items'

@Component({
  selector: 'demo-contact-split',
  imports: [ContactSplit],
  template: `
    <uv-contact-split [heading]="'Talk to a human'" [subheading]="'Questions about licences, a bug in a block, or a talk invitation: we read everything.'" [ways]="contactWays" [city]="'Kuala Lumpur'" (send)="onSend($event)"></uv-contact-split>
  `,
})
export class Example {
  protected readonly contactWays = contactWays
  protected readonly log = useLog()
  protected onSend(e: any) {
    this.log(`Sent (${e.topic}) from ${e.email}`)
  }
}
