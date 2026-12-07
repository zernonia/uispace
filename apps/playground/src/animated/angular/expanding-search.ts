// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ExpandingSearch } from '@registry/angular/expanding-search'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-expanding-search',
  imports: [ExpandingSearch],
  template: `
    <uv-expanding-search (query)="onQuery($event)"></uv-expanding-search>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onQuery(e: any) {
    this.log(`Searching for “${e.query}”`)
  }
}
