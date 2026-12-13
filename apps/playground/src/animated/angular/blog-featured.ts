// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BlogFeatured } from '@registry/angular/blog-featured'
import { useLog } from '../../components/angular/log'
import { featuredPosts } from '../items'

@Component({
  selector: 'demo-blog-featured',
  imports: [BlogFeatured],
  template: `
    <us-blog-featured [heading]="'The uispace journal'" [subheading]="'Field notes on motion design, physics and shipping one library to six frameworks.'" [posts]="featuredPosts" (open)="onOpen($event)"></us-blog-featured>
  `,
})
export class Example {
  protected readonly featuredPosts = featuredPosts
  protected readonly log = useLog()
  protected onOpen(e: any) {
    this.log(`Opened ${e.id}`)
  }
}
