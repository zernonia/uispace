// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Halftone } from '@registry/angular/halftone'

@Component({
  selector: 'demo-halftone--color',
  imports: [Halftone],
  template: `
    <uv-halftone [color]="'#f472b6'"><strong class="scene-label">Halftone</strong></uv-halftone>
  `,
})
export class Example {

}
