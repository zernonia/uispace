// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Silk } from '@registry/angular/silk'

@Component({
  selector: 'demo-silk',
  imports: [Silk],
  template: `
    <us-silk><strong class="scene-label">Touch the fabric</strong></us-silk>
  `,
})
export class Example {

}
