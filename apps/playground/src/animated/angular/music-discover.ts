// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { MusicDiscover } from '@registry/angular/music-discover'
import { useLog } from '../../components/angular/log'
import { albums } from '../items'

@Component({
  selector: 'demo-music-discover',
  imports: [MusicDiscover],
  template: `
    <us-music-discover [heading]="'Find your next album'" [subheading]="'Right to keep, left to skip.'" [albums]="albums" (keep)="onKeep($event)"></us-music-discover>
  `,
})
export class Example {
  protected readonly albums = albums
  protected readonly log = useLog()
  protected onKeep(e: any) {
    this.log(`Kept ${e.id}`)
  }
}
