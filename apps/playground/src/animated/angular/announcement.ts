// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Announcement } from '@registry/angular/announcement'

@Component({
  selector: 'demo-announcement',
  imports: [Announcement],
  template: `
    <uv-announcement><span>90 Pro shaders are here</span><span slot="tag">New</span></uv-announcement>
  `,
})
export class Example {

}
