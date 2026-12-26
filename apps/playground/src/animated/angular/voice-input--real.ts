// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { VoiceInput } from '@registry/angular/voice-input'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-voice-input--real',
  imports: [VoiceInput],
  template: `
    <us-voice-input [placeholder]="'Press the microphone and say something'" (stop)="onStop($event)" (cancel)="onCancel($event)"></us-voice-input>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onStop(e: any) {
    this.log(`${e.seconds}s: ${e.text || "nothing said"}`)
  }
  protected onCancel(e: any) {
    this.log(`Cancelled`)
  }
}
