// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DnaHelix } from '@registry-pro/angular/dna-helix'

@Component({
  selector: 'demo-dna-helix--slow',
  imports: [DnaHelix],
  template: `
    <us-dna-helix [speed]="0.3"><strong class="pro-label">Hold to unwind</strong></us-dna-helix>
  `,
})
export class Example {

}
