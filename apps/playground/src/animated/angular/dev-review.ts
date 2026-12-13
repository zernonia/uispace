// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DevReview } from '@registry/angular/dev-review'
import { useLog } from '../../components/angular/log'
import { diffBefore, diffAfter, commits } from '../items'

@Component({
  selector: 'demo-dev-review',
  imports: [DevReview],
  template: `
    <us-dev-review [heading]="'Review: spring tuning'" [subheading]="'Three commits from Maya, waiting on you.'" [original]="diffBefore" [changed]="diffAfter" [file]="'core/src/physics.ts'" [commits]="commits" (review)="onReview($event)"></us-dev-review>
  `,
})
export class Example {
  protected readonly diffBefore = diffBefore
  protected readonly diffAfter = diffAfter
  protected readonly commits = commits
  protected readonly log = useLog()
  protected onReview(e: any) {
    this.log(`Review: ${e.verdict}`)
  }
}
