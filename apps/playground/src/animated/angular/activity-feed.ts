// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ActivityFeed } from '@registry/angular/activity-feed'
import { useLog } from '../../components/angular/log'
import { feedItems } from '../items'

@Component({
  selector: 'demo-activity-feed',
  imports: [ActivityFeed],
  template: `
    <us-activity-feed [heading]="'What’s happening'" [subheading]="'Across your workspace.'" [items]="feedItems" (more)="onMore($event)"></us-activity-feed>
  `,
})
export class Example {
  protected readonly feedItems = feedItems
  protected readonly log = useLog()
  protected onMore(e: any) {
    this.log(`Showing ${e.shown}`)
  }
}
