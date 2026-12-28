// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ScrollFilm } from '@registry/angular/scroll-film'
import { lensFrames, lensCaptions } from '../items'

@Component({
  selector: 'demo-scroll-film',
  imports: [ScrollFilm],
  template: `
    <div class="demo-scene scene-scroll scene-film" role="region" aria-label="Scroll here" tabindex="0">
      <us-scroll-film [frames]="lensFrames" [captions]="lensCaptions" [screens]="5" [label]="'A camera lens turning, coming apart and closing again'"></us-scroll-film>
    </div>
  `,
})
export class Example {
  protected readonly lensFrames = lensFrames
  protected readonly lensCaptions = lensCaptions
}
