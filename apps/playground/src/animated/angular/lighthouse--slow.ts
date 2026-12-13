// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Lighthouse } from '@registry-pro/angular/lighthouse'

@Component({
  selector: 'demo-lighthouse--slow',
  imports: [Lighthouse],
  template: `
    <us-lighthouse [speed]="0.3"><strong class="pro-label">Signal the ships</strong></us-lighthouse>
  `,
})
export class Example {

}
