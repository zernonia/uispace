// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HorizonSun } from '@registry-pro/angular/horizon-sun'

@Component({
  selector: 'demo-horizon-sun--slow',
  imports: [HorizonSun],
  template: `
    <uv-horizon-sun [speed]="0.3"><strong class="pro-label">Chase the sunset</strong></uv-horizon-sun>
  `,
})
export class Example {

}
