// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Lanterns } from '@registry/angular/lanterns'

@Component({
  selector: 'demo-lanterns',
  imports: [Lanterns],
  template: `
    <uv-lanterns><strong class="scene-label">Release a lantern</strong></uv-lanterns>
  `,
})
export class Example {

}
