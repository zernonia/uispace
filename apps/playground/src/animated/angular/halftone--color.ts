// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Halftone } from '@registry-pro/angular/halftone'

@Component({
  selector: 'demo-halftone--color',
  imports: [Halftone],
  template: `
    <uv-halftone [color]="'#f472b6'"><strong class="pro-label">Halftone</strong></uv-halftone>
  `,
})
export class Example {

}
