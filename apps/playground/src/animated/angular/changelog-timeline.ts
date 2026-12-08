// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ChangelogTimeline } from '@registry/angular/changelog-timeline'
import { releases } from '../items'

@Component({
  selector: 'demo-changelog-timeline',
  imports: [ChangelogTimeline],
  template: `
    <uv-changelog-timeline [title]="'Changelog'" [subtitle]="'New components, fixes and improvements, every week.'" [items]="releases"></uv-changelog-timeline>
  `,
})
export class Example {
  protected readonly releases = releases
}
