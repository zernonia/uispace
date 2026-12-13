// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DnaHelix } from '@registry-pro/angular/dna-helix'

@Component({
  selector: 'demo-dna-helix',
  imports: [DnaHelix],
  template: `
    <us-dna-helix><strong class="pro-label">Hold to unwind</strong></us-dna-helix>
  `,
})
export class Example {

}
