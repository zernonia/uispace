// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PuzzleCube } from '@registry-pro/angular/puzzle-cube'

@Component({
  selector: 'demo-puzzle-cube--slow',
  imports: [PuzzleCube],
  template: `
    <uv-puzzle-cube [speed]="0.3"><strong class="pro-label">Twist it</strong></uv-puzzle-cube>
  `,
})
export class Example {

}
