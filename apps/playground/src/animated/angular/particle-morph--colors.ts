// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ParticleMorph } from '@registry-pro/angular/particle-morph'

@Component({
  selector: 'demo-particle-morph--colors',
  imports: [ParticleMorph],
  template: `
    <us-particle-morph [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Click to morph</strong></us-particle-morph>
  `,
})
export class Example {

}
