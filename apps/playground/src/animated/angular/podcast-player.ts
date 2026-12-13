// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PodcastPlayer } from '@registry/angular/podcast-player'
import { useLog } from '../../components/angular/log'
import { demoTone, playerEpisodes } from '../items'

@Component({
  selector: 'demo-podcast-player',
  imports: [PodcastPlayer],
  template: `
    <us-podcast-player [heading]="'Listen'" [subheading]="'New episodes every Thursday.'" [show]="'Spring Loaded'" [src]="demoTone" [episodes]="playerEpisodes" (pick)="onPick($event)"></us-podcast-player>
  `,
})
export class Example {
  protected readonly demoTone = demoTone
  protected readonly playerEpisodes = playerEpisodes
  protected readonly log = useLog()
  protected onPick(e: any) {
    this.log(`Episode ${e.id}`)
  }
}
