// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ShatterSphere } from '@registry-pro/angular/shatter-sphere'

@Component({
  selector: 'demo-shatter-sphere--slow',
  imports: [ShatterSphere],
  template: `
    <us-shatter-sphere [speed]="0.3"><strong class="pro-label">Break it</strong></us-shatter-sphere>
  `,
})
export class Example {

}
