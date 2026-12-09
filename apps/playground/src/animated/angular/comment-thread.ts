// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CommentThread } from '@registry/angular/comment-thread'
import { useLog } from '../../components/angular/log'
import { thread } from '../items'

@Component({
  selector: 'demo-comment-thread',
  imports: [CommentThread],
  template: `
    <uv-comment-thread [comments]="thread" (like)="onLike($event)"></uv-comment-thread>
  `,
})
export class Example {
  protected readonly thread = thread
  protected readonly log = useLog()
  protected onLike(e: any) {
    this.log(`${e.liked ? "Liked" : "Unliked"} ${e.id}`)
  }
}
