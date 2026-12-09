// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HeroWaitlist } from '@registry/angular/hero-waitlist'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-hero-waitlist',
  imports: [HeroWaitlist],
  template: `
    <uv-hero-waitlist [heading]="'Motion that ships to every framework'" [subheading]="'uiverse Pro adds WebGL scenes and new blocks every month. Join the list for early access and launch pricing.'" [badge]="'Pro is coming in January'" [count]="2418" [avatars]="['MC', 'JW', 'PN', 'KM', 'AL']" (join)="onJoin($event)"></uv-hero-waitlist>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onJoin(e: any) {
    this.log(`Joined as #${e.position}`)
  }
}
