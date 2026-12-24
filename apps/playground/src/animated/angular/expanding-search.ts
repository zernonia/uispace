// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ExpandingSearch } from '@registry/angular/expanding-search'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-expanding-search',
  imports: [ExpandingSearch],
  template: `
    <div class="demo-scene scene-bar scene-bar-site">
      <b class="scene-brand"><i></i>Northwind</b><nav class="scene-nav"><span>Docs</span><span>Blog</span><span>Pricing</span></nav>
      <us-expanding-search (query)="onQuery($event)"></us-expanding-search>
      <div class="scene-site"><b>Slow trips, well planned</b><span>Trains, small hotels and one good meal a day.</span></div>
    </div>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onQuery(e: any) {
    this.log(`Searching for “${e.query}”`)
  }
}
