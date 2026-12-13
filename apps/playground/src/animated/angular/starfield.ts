// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Starfield } from '@registry/angular/starfield'

@Component({
  selector: 'demo-starfield',
  imports: [Starfield],
  template: `
    <us-starfield><strong class="scene-label">Hold to warp</strong></us-starfield>
  `,
})
export class Example {

}
