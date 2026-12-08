// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ExpandingSearch } from '@registry/angular/expanding-search'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-expanding-search',
  imports: [ExpandingSearch],
  template: `
    <div class="demo-scene scene-bar">
      <b class="scene-brand"><i></i>Northwind</b><nav class="scene-nav"><span>Docs</span><span>Blog</span><span>Pricing</span></nav>
      <uv-expanding-search (query)="onQuery($event)"></uv-expanding-search>
    </div>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onQuery(e: any) {
    this.log(`Searching for “${e.query}”`)
  }
}
