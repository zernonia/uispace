// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CommentThread } from '@registry/angular/comment-thread'
import { useLog } from '../../components/angular/log'
import { thread, threadSolo } from '../items'

@Component({
  selector: 'demo-comment-thread--solo',
  imports: [CommentThread],
  template: `
    <us-comment-thread [comments]="threadSolo" (like)="onLike($event)"></us-comment-thread>
  `,
})
export class Example {
  protected readonly thread = thread
  protected readonly threadSolo = threadSolo
  protected readonly log = useLog()
  protected onLike(e: any) {
    this.log(`${e.liked ? "Liked" : "Unliked"} ${e.id}`)
  }
}
