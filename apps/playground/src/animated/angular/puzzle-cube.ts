// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PuzzleCube } from '@registry-pro/angular/puzzle-cube'

@Component({
  selector: 'demo-puzzle-cube',
  imports: [PuzzleCube],
  template: `
    <us-puzzle-cube><strong class="pro-label">Twist it</strong></us-puzzle-cube>
  `,
})
export class Example {

}
