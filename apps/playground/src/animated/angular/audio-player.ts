// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { AudioPlayer } from '@registry/angular/audio-player'
import { useLog } from '../../components/angular/log'
import { demoTone } from '../items'

@Component({
  selector: 'demo-audio-player',
  imports: [AudioPlayer],
  template: `
    <div class="demo-scene scene-track">
      <img class="scene-cover" alt="" src="https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&amp;fit=crop&amp;w=120&amp;h=120&amp;q=75" /><span class="scene-who"><b>Low Tide</b><small>Ines Moreau · Shoreline EP</small></span>
      <us-audio-player [src]="demoTone" [track]="'Lofi tone'" (playChange)="onPlayChange($event)"></us-audio-player>
    </div>
  `,
})
export class Example {
  protected readonly demoTone = demoTone
  protected readonly log = useLog()
  protected onPlayChange(e: any) {
    this.log(e.playing ? 'Playing' : 'Paused')
  }
}
