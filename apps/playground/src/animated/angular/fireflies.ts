// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Fireflies } from '@registry/angular/fireflies'

@Component({
  selector: 'demo-fireflies',
  imports: [Fireflies],
  template: `
    <uv-fireflies><strong class="scene-label">Gather them</strong></uv-fireflies>
  `,
})
export class Example {

}
