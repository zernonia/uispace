// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ArcadeButton } from '@registry-pro/angular/arcade-button'

@Component({
  selector: 'demo-arcade-button--slow',
  imports: [ArcadeButton],
  template: `
    <uv-arcade-button [speed]="0.3"><strong class="pro-label">Insert coin</strong></uv-arcade-button>
  `,
})
export class Example {

}
