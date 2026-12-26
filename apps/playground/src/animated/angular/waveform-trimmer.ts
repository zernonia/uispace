// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { WaveformTrimmer } from '@registry/angular/waveform-trimmer'
import { useLog } from '../../components/angular/log'
import { harbourTune } from '../items'

@Component({
  selector: 'demo-waveform-trimmer',
  imports: [WaveformTrimmer],
  template: `
    <us-waveform-trimmer [src]="harbourTune" [name]="'Harbour, take 3'" [start]="1.6" [end]="4.8" (change)="onChange($event)" (save)="onSave($event)"></us-waveform-trimmer>
  `,
})
export class Example {
  protected readonly Math = Math
  protected readonly harbourTune = harbourTune
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`${e.cut ? "Cut" : "Keep"} ${e.start.toFixed(1)} to ${e.end.toFixed(1)}`)
  }
  protected onSave(e: any) {
    this.log(`${e.name}, ${Math.round(e.file.size / 1024)} KB`)
  }
}
