// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { VoiceInput } from '@registry/angular/voice-input'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-voice-input',
  imports: [VoiceInput],
  template: `
    <us-voice-input [sample]="'Remind me to water the plants on Friday, and ask Kenji whether the greenhouse key is still under the blue pot.'" [placeholder]="'Press the microphone and talk'" (stop)="onStop($event)" (cancel)="onCancel($event)"></us-voice-input>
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
