// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HeroSearch } from '@registry/angular/hero-search'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-hero-search',
  imports: [HeroSearch],
  template: `
    <uv-hero-search [heading]="'Find the component you’re picturing'" [subheading]="'Search 240 motion-first components, blocks and templates by what they do, not what they’re called.'" [examples]="['a card that flips on hover', 'pricing with a yearly toggle', 'a sheet you can fling away', 'confetti on success']" [popular]="['Pricing', 'Hero', 'Dashboard', 'Charts', 'Login']" (search)="onSearch($event)"></uv-hero-search>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onSearch(e: any) {
    this.log(`Searched “${e.query}”`)
  }
}
