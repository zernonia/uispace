// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { VideoCourse } from '@registry/angular/video-course'
import { useLog } from '../../components/angular/log'
import { lessons, coursePoster } from '../items'

@Component({
  selector: 'demo-video-course',
  imports: [VideoCourse],
  template: `
    <uv-video-course [heading]="'Learn motion'" [subheading]="'Six short lessons.'" [course]="'Motion for the web'" [lessons]="lessons" [poster]="coursePoster" (complete)="onComplete($event)"></uv-video-course>
  `,
})
export class Example {
  protected readonly lessons = lessons
  protected readonly coursePoster = coursePoster
  protected readonly log = useLog()
  protected onComplete(e: any) {
    this.log(`${e.done} of ${e.total}`)
  }
}
