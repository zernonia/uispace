// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DotField } from '@registry/angular/dot-field'

@Component({
  selector: 'demo-dot-field',
  imports: [DotField],
  template: `
    <uv-dot-field><strong class="scene-label">Click anywhere</strong></uv-dot-field>
  `,
})
export class Example {

}
