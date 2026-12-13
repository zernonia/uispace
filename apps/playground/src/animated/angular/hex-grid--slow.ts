// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HexGrid } from '@registry-pro/angular/hex-grid'

@Component({
  selector: 'demo-hex-grid--slow',
  imports: [HexGrid],
  template: `
    <us-hex-grid [speed]="0.3"><strong class="pro-label">Click a cell</strong></us-hex-grid>
  `,
})
export class Example {

}
