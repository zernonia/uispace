// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NotFound } from '@registry/angular/not-found'
import { useLog } from '../../components/angular/log'
import { lostLinks } from '../items'

@Component({
  selector: 'demo-not-found',
  imports: [NotFound],
  template: `
    <uv-not-found [title]="'This page drifted off'" [subtitle]="'The link may be old, or the page moved. Try a search, or start from one of these.'" [links]="lostLinks" (find)="onFind($event)" (navigate)="onNavigate($event)"></uv-not-found>
  `,
})
export class Example {
  protected readonly lostLinks = lostLinks
  protected readonly log = useLog()
  protected onFind(e: any) {
    this.log(`Searched ${e.query}`)
  }
  protected onNavigate(e: any) {
    this.log(`Went to ${e.id}`)
  }
}
