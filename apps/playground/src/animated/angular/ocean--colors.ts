// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Ocean } from '@registry-pro/angular/ocean'

@Component({
  selector: 'demo-ocean--colors',
  imports: [Ocean],
  template: `
    <us-ocean [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Hold for a storm</strong></us-ocean>
  `,
})
export class Example {

}
