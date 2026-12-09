// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PodcastEpisodes } from '@registry/angular/podcast-episodes'
import { useLog } from '../../components/angular/log'
import { episodes } from '../items'

@Component({
  selector: 'demo-podcast-episodes',
  imports: [PodcastEpisodes],
  template: `
    <uv-podcast-episodes [show]="'Spring Loaded · a podcast'" [heading]="'Latest episodes'" [episodes]="episodes" (play)="onPlay($event)"></uv-podcast-episodes>
  `,
})
export class Example {
  protected readonly episodes = episodes
  protected readonly log = useLog()
  protected onPlay(e: any) {
    this.log(`${e.playing ? "Playing" : "Paused"} ${e.id}`)
  }
}
