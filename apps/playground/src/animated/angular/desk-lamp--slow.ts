// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DeskLamp } from '@registry-pro/angular/desk-lamp'

@Component({
  selector: 'demo-desk-lamp--slow',
  imports: [DeskLamp],
  template: `
    <us-desk-lamp [speed]="0.3"><strong class="pro-label">Point the lamp</strong></us-desk-lamp>
  `,
})
export class Example {

}
