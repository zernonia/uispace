// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ParticleMorph } from '@registry-pro/angular/particle-morph'

@Component({
  selector: 'demo-particle-morph--slow',
  imports: [ParticleMorph],
  template: `
    <uv-particle-morph [speed]="0.3"><strong class="pro-label">Click to morph</strong></uv-particle-morph>
  `,
})
export class Example {

}
