// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SitePreview } from '@registry/angular/site-preview'
import { useLog } from '../../components/angular/log'
import { previewPages } from '../items'

@Component({
  selector: 'demo-site-preview',
  imports: [SitePreview],
  template: `
    <us-site-preview [heading]="'Your site, live'" [subheading]="'Click a tab.'" [pages]="previewPages" (open)="onOpen($event)"></us-site-preview>
  `,
})
export class Example {
  protected readonly previewPages = previewPages
  protected readonly log = useLog()
  protected onOpen(e: any) {
    this.log(`Opened ${e.id}`)
  }
}
