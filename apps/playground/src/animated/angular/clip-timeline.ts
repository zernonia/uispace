// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ClipTimeline } from '@registry/angular/clip-timeline'
import { useLog } from '../../components/angular/log'
import { filmTracks, filmClips } from '../items'

@Component({
  selector: 'demo-clip-timeline',
  imports: [ClipTimeline],
  template: `
    <us-clip-timeline [tracks]="filmTracks" [clips]="filmClips" [duration]="18" [time]="4.2" [label]="'Iceland, rough cut'" (change)="onChange($event)" (select)="onSelect($event)"></us-clip-timeline>
  `,
})
export class Example {
  protected readonly filmTracks = filmTracks
  protected readonly filmClips = filmClips
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`${e.clips.length} clips`)
  }
  protected onSelect(e: any) {
    this.log(e.clip ? e.clip.label : 'Nothing chosen')
  }
}
