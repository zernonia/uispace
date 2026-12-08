// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { GodRays } from '@registry-pro/angular/god-rays'

@Component({
  selector: 'demo-god-rays--slow',
  imports: [GodRays],
  template: `
    <uv-god-rays [speed]="0.3"><strong class="pro-label">Move the light</strong></uv-god-rays>
  `,
})
export class Example {

}
