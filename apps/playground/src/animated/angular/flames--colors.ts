// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Flames } from '@registry-pro/angular/flames'

@Component({
  selector: 'demo-flames--colors',
  imports: [Flames],
  template: `
    <us-flames [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Hold to stoke</strong></us-flames>
  `,
})
export class Example {

}
