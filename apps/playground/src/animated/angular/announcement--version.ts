// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Announcement } from '@registry/angular/announcement'

@Component({
  selector: 'demo-announcement--version',
  imports: [Announcement],
  template: `
    <div class="demo-scene scene-photo scene-photo-dusk scene-announce">
      <us-announcement><span>Solid and Angular adapters</span><span slot="tag">v2.0</span></us-announcement>
      <b class="scene-title">Plan less, see more</b><p class="scene-text">Trips put together by people who live there.</p>
    </div>
  `,
})
export class Example {

}
