// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { VideoPlayer } from '@registry/angular/video-player'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-video-player--short',
  imports: [VideoPlayer],
  template: `
    <us-video-player [caption]="'Dock magnify, 30 seconds'" [duration]="30" (playChange)="onPlayChange($event)"></us-video-player>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onPlayChange(e: any) {
    this.log(e.playing ? 'Playing' : 'Paused')
  }
}
