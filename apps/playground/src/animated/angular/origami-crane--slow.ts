// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { OrigamiCrane } from '@registry-pro/angular/origami-crane'

@Component({
  selector: 'demo-origami-crane--slow',
  imports: [OrigamiCrane],
  template: `
    <us-origami-crane [speed]="0.3"><strong class="pro-label">Fly with it</strong></us-origami-crane>
  `,
})
export class Example {

}
