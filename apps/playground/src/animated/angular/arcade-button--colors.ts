// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ArcadeButton } from '@registry-pro/angular/arcade-button'

@Component({
  selector: 'demo-arcade-button--colors',
  imports: [ArcadeButton],
  template: `
    <us-arcade-button [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Insert coin</strong></us-arcade-button>
  `,
})
export class Example {

}
