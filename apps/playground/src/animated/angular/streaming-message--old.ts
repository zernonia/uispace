// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { StreamingMessage } from '@registry/angular/streaming-message'
import { useLog } from '../../components/angular/log'
import { streamAnswers } from '../items'

@Component({
  selector: 'demo-streaming-message--old',
  imports: [StreamingMessage],
  template: `
    <div class="demo-scene scene-chatlog">
      <p class="scene-ask">Which spring should I use for a drawer?</p>
      <us-streaming-message [answers]="streamAnswers" [index]="at()" [writeIn]="false" (retry)="onRetry($event)" (rate)="onRate($event)" (answerChange)="onAnswerChange($event)"></us-streaming-message>
    </div>
  `,
})
export class Example {
  protected readonly streamAnswers = streamAnswers
  protected readonly at = signal(0)
  protected readonly log = useLog()
  protected onRetry(e: any) {
    this.at.set(this.at() === 1 ? 0 : 1)
    this.log(`Trying again`)
  }
  protected onRate(e: any) {
    this.log(`${e.value ? "Rated " + e.value : "Rating removed"}`)
  }
  protected onAnswerChange(e: any) {
    this.at.set(e.index)
    this.log(`Answer ${e.index + 1}`)
  }
}
