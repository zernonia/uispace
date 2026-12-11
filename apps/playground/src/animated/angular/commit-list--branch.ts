// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CommitList } from '@registry/angular/commit-list'
import { useLog } from '../../components/angular/log'
import { commits } from '../items'

@Component({
  selector: 'demo-commit-list--branch',
  imports: [CommitList],
  template: `
    <uv-commit-list [commits]="commits" [branch]="'feat/sheet-fling'" (copy)="onCopy($event)"></uv-commit-list>
  `,
})
export class Example {
  protected readonly commits = commits
  protected readonly log = useLog()
  protected onCopy(e: any) {
    this.log(`Copied ${e.sha.slice(0, 7)}`)
  }
}
