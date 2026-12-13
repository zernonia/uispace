// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PuzzleCube } from '@registry-pro/angular/puzzle-cube'

@Component({
  selector: 'demo-puzzle-cube--slow',
  imports: [PuzzleCube],
  template: `
    <us-puzzle-cube [speed]="0.3"><strong class="pro-label">Twist it</strong></us-puzzle-cube>
  `,
})
export class Example {

}
