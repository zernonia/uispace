// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ShatterSphere } from '@registry-pro/angular/shatter-sphere'

@Component({
  selector: 'demo-shatter-sphere--colors',
  imports: [ShatterSphere],
  template: `
    <uv-shatter-sphere [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Break it</strong></uv-shatter-sphere>
  `,
})
export class Example {

}
