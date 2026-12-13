// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { AudioPlayer } from '@registry/angular/audio-player'
import { useLog } from '../../components/angular/log'
import { demoTone } from '../items'

@Component({
  selector: 'demo-audio-player',
  imports: [AudioPlayer],
  template: `
    <us-audio-player [src]="demoTone" [track]="'Lofi tone'" (playChange)="onPlayChange($event)"></us-audio-player>
  `,
})
export class Example {
  protected readonly demoTone = demoTone
  protected readonly log = useLog()
  protected onPlayChange(e: any) {
    this.log(e.playing ? 'Playing' : 'Paused')
  }
}
