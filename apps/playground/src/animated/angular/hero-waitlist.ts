// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HeroWaitlist } from '@registry/angular/hero-waitlist'
import { useLog } from '../../components/angular/log'
import { waitlistFaces } from '../items'

@Component({
  selector: 'demo-hero-waitlist',
  imports: [HeroWaitlist],
  template: `
    <us-hero-waitlist [heading]="'Motion that ships to every framework'" [subheading]="'uispace adds new blocks and templates every month. Join the list for early access and launch pricing.'" [badge]="'Templates are coming in January'" [count]="2418" [avatars]="waitlistFaces" (join)="onJoin($event)"></us-hero-waitlist>
  `,
})
export class Example {
  protected readonly waitlistFaces = waitlistFaces
  protected readonly log = useLog()
  protected onJoin(e: any) {
    this.log(`Joined as #${e.position}`)
  }
}
