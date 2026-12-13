// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { RoadmapVote } from '@registry/angular/roadmap-vote'
import { useLog } from '../../components/angular/log'
import { roadmapItems, stepsList } from '../items'

@Component({
  selector: 'demo-roadmap-vote',
  imports: [RoadmapVote],
  template: `
    <us-roadmap-vote [heading]="'What should we build next?'" [subheading]="'Put it in your order.'" [items]="roadmapItems" [stages]="stepsList" [stage]="1" (reorder)="onReorder($event)"></us-roadmap-vote>
  `,
})
export class Example {
  protected readonly roadmapItems = roadmapItems
  protected readonly stepsList = stepsList
  protected readonly log = useLog()
  protected onReorder(e: any) {
    this.log(`Order: ${e.ids.join(", ")}`)
  }
}
