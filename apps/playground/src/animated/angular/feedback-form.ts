// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FeedbackForm } from '@registry/angular/feedback-form'
import { useLog } from '../../components/angular/log'
import { feedbackTopics } from '../items'

@Component({
  selector: 'demo-feedback-form',
  imports: [FeedbackForm],
  template: `
    <us-feedback-form [heading]="'How are we doing?'" [subheading]="'Thirty seconds, tops.'" [topics]="feedbackTopics" (send)="onSend($event)"></us-feedback-form>
  `,
})
export class Example {
  protected readonly feedbackTopics = feedbackTopics
  protected readonly log = useLog()
  protected onSend(e: any) {
    this.log(`Mood ${e.mood}, ${e.topics.length} topics`)
  }
}
