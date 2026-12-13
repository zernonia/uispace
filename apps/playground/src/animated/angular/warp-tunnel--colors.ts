// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { WarpTunnel } from '@registry-pro/angular/warp-tunnel'

@Component({
  selector: 'demo-warp-tunnel--colors',
  imports: [WarpTunnel],
  template: `
    <us-warp-tunnel [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Hold for warp</strong></us-warp-tunnel>
  `,
})
export class Example {

}
