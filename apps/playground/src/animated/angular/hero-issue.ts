// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HeroIssue } from '@registry/angular/hero-issue'
import { useLog } from '../../components/angular/log'
import { issuePages } from '../items'

@Component({
  selector: 'demo-hero-issue',
  imports: [HeroIssue],
  template: `
    <us-hero-issue [heading]="'Cities, told by the people awake in them'" [subheading]="'A printed quarterly of long stories and photographs. Pull a page and look inside.'" [primary]="'Subscribe'" [note]="'Four issues a year. No adverts.'" [masthead]="'Inkwell'" [issue]="'Issue 24: Night shifts'" [pages]="issuePages" (action)="onAction($event)" (turn)="onTurn($event)"></us-hero-issue>
  `,
})
export class Example {
  protected readonly issuePages = issuePages
  protected readonly log = useLog()
  protected onAction(e: any) {
    this.log(`Clicked ${e.action}`)
  }
  protected onTurn(e: any) {
    this.log(`Page ${e.page}`)
  }
}
