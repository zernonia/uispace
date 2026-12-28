// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ScrollFilm } from '@registry/angular/scroll-film'
import { lensFrames, lensCaptions, paintEvening, eveningCaptions } from '../items'

@Component({
  selector: 'demo-scroll-film--draw',
  imports: [ScrollFilm],
  template: `
    <div class="demo-scene scene-scroll scene-film" role="region" aria-label="Scroll here" tabindex="0">
      <us-scroll-film [captions]="eveningCaptions" [screens]="4" [label]="'The sun setting over a harbour town'" [draw]="paintEvening"></us-scroll-film>
    </div>
  `,
})
export class Example {
  protected readonly lensFrames = lensFrames
  protected readonly lensCaptions = lensCaptions
  protected readonly paintEvening = paintEvening
  protected readonly eveningCaptions = eveningCaptions
}
