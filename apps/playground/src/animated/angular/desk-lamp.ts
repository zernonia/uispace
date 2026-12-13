// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DeskLamp } from '@registry-pro/angular/desk-lamp'

@Component({
  selector: 'demo-desk-lamp',
  imports: [DeskLamp],
  template: `
    <us-desk-lamp><strong class="pro-label">Point the lamp</strong></us-desk-lamp>
  `,
})
export class Example {

}
