// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Announcement } from '@registry/angular/announcement'

@Component({
  selector: 'demo-announcement--version',
  imports: [Announcement],
  template: `
    <us-announcement><span>Solid and Angular adapters</span><span slot="tag">v2.0</span></us-announcement>
  `,
})
export class Example {

}
