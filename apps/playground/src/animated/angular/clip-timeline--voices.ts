// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ClipTimeline } from '@registry/angular/clip-timeline'
import { useLog } from '../../components/angular/log'
import { filmTracks, filmClips, voiceTracks, voiceClips } from '../items'

@Component({
  selector: 'demo-clip-timeline--voices',
  imports: [ClipTimeline],
  template: `
    <us-clip-timeline [tracks]="voiceTracks" [clips]="voiceClips" [duration]="20" [time]="6" [label]="'Episode 12'" (change)="onChange($event)" (select)="onSelect($event)"></us-clip-timeline>
  `,
})
export class Example {
  protected readonly filmTracks = filmTracks
  protected readonly filmClips = filmClips
  protected readonly voiceTracks = voiceTracks
  protected readonly voiceClips = voiceClips
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`${e.clips.length} clips`)
  }
  protected onSelect(e: any) {
    this.log(e.clip ? e.clip.label : 'Nothing chosen')
  }
}
