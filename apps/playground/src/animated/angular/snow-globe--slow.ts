// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SnowGlobe } from '@registry-pro/angular/snow-globe'

@Component({
  selector: 'demo-snow-globe--slow',
  imports: [SnowGlobe],
  template: `
    <uv-snow-globe [speed]="0.3"><strong class="pro-label">Shake it</strong></uv-snow-globe>
  `,
})
export class Example {

}
