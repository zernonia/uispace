// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { VideoPlayer } from '@registry/angular/video-player'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-video-player',
  imports: [VideoPlayer],
  template: `
    <uv-video-player [caption]="'Springs, explained in 90 seconds'" (playChange)="onPlayChange($event)"></uv-video-player>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onPlayChange(e: any) {
    this.log(e.playing ? 'Playing' : 'Paused')
  }
}
