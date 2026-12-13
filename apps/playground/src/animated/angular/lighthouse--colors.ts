// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Lighthouse } from '@registry-pro/angular/lighthouse'

@Component({
  selector: 'demo-lighthouse--colors',
  imports: [Lighthouse],
  template: `
    <us-lighthouse [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Signal the ships</strong></us-lighthouse>
  `,
})
export class Example {

}
