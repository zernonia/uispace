// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DnaHelix } from '@registry-pro/angular/dna-helix'

@Component({
  selector: 'demo-dna-helix--colors',
  imports: [DnaHelix],
  template: `
    <uv-dna-helix [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Hold to unwind</strong></uv-dna-helix>
  `,
})
export class Example {

}
