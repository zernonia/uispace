// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BreathingSphere } from '@registry-pro/angular/breathing-sphere'

@Component({
  selector: 'demo-breathing-sphere--colors',
  imports: [BreathingSphere],
  template: `
    <uv-breathing-sphere [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Hover to reach</strong></uv-breathing-sphere>
  `,
})
export class Example {

}
