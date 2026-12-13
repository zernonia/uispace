// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Announcement } from '@registry/angular/announcement'

@Component({
  selector: 'demo-announcement',
  imports: [Announcement],
  template: `
    <us-announcement><span>Page templates are here</span><span slot="tag">New</span></us-announcement>
  `,
})
export class Example {

}
