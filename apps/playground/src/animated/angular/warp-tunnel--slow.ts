// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { WarpTunnel } from '@registry-pro/angular/warp-tunnel'

@Component({
  selector: 'demo-warp-tunnel--slow',
  imports: [WarpTunnel],
  template: `
    <uv-warp-tunnel [speed]="0.3"><strong class="pro-label">Hold for warp</strong></uv-warp-tunnel>
  `,
})
export class Example {

}
