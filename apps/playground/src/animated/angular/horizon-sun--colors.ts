// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HorizonSun } from '@registry-pro/angular/horizon-sun'

@Component({
  selector: 'demo-horizon-sun--colors',
  imports: [HorizonSun],
  template: `
    <uv-horizon-sun [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Chase the sunset</strong></uv-horizon-sun>
  `,
})
export class Example {

}
