// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Keycaps } from '@registry-pro/angular/keycaps'

@Component({
  selector: 'demo-keycaps--slow',
  imports: [Keycaps],
  template: `
    <us-keycaps [speed]="0.3"><strong class="pro-label">Type something</strong></us-keycaps>
  `,
})
export class Example {

}
