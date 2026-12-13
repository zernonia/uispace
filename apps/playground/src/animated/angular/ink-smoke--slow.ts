// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { InkSmoke } from '@registry-pro/angular/ink-smoke'

@Component({
  selector: 'demo-ink-smoke--slow',
  imports: [InkSmoke],
  template: `
    <us-ink-smoke [speed]="0.3"><strong class="pro-label">Stir the ink</strong></us-ink-smoke>
  `,
})
export class Example {

}
