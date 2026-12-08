// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BreathingSphere } from '@registry-pro/angular/breathing-sphere'

@Component({
  selector: 'demo-breathing-sphere--slow',
  imports: [BreathingSphere],
  template: `
    <uv-breathing-sphere [speed]="0.3"><strong class="pro-label">Hover to reach</strong></uv-breathing-sphere>
  `,
})
export class Example {

}
