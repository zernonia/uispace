// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BlackHole } from '@registry-pro/angular/black-hole'

@Component({
  selector: 'demo-black-hole--colors',
  imports: [BlackHole],
  template: `
    <us-black-hole [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Hold to feed it</strong></us-black-hole>
  `,
})
export class Example {

}
