// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ToriiDusk } from '@registry-pro/angular/torii-dusk'

@Component({
  selector: 'demo-torii-dusk--slow',
  imports: [ToriiDusk],
  template: `
    <us-torii-dusk [speed]="0.3"><strong class="pro-label">Walk around the gate</strong></us-torii-dusk>
  `,
})
export class Example {

}
