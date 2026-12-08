// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HexGrid } from '@registry-pro/angular/hex-grid'

@Component({
  selector: 'demo-hex-grid--colors',
  imports: [HexGrid],
  template: `
    <uv-hex-grid [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Click a cell</strong></uv-hex-grid>
  `,
})
export class Example {

}
