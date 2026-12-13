// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BlogGrid } from '@registry/angular/blog-grid'
import { useLog } from '../../components/angular/log'
import { posts } from '../items'

@Component({
  selector: 'demo-blog-grid',
  imports: [BlogGrid],
  template: `
    <us-blog-grid [title]="'From the blog'" [subtitle]="'Notes on motion, physics and shipping components to six frameworks.'" [posts]="posts" (open)="onOpen($event)"></us-blog-grid>
  `,
})
export class Example {
  protected readonly posts = posts
  protected readonly log = useLog()
  protected onOpen(e: any) {
    this.log(`Opened ${e.id}`)
  }
}
