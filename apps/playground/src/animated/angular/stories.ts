// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Stories } from '@registry/angular/stories'
import { useLog } from '../../components/angular/log'
import { tripStories, storyAuthor, storyFace } from '../items'

@Component({
  selector: 'demo-stories',
  imports: [Stories],
  template: `
    <us-stories [items]="tripStories" [author]="storyAuthor" [avatar]="storyFace" [time]="'2 h'" (change)="onChange($event)" (close)="onClose($event)" (end)="onEnd($event)"></us-stories>
  `,
})
export class Example {
  protected readonly tripStories = tripStories
  protected readonly storyAuthor = storyAuthor
  protected readonly storyFace = storyFace
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`Story ${e.index + 1}: ${e.item.title}`)
  }
  protected onClose(e: any) {
    this.log(`Closed${e.swiped ? " with a swipe" : ""}`)
  }
  protected onEnd(e: any) {
    this.log(`That was the last one`)
  }
}
