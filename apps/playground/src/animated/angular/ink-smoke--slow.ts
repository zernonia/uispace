// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { InkSmoke } from '@registry-pro/angular/ink-smoke'

@Component({
  selector: 'demo-ink-smoke--slow',
  imports: [InkSmoke],
  template: `
    <uv-ink-smoke [speed]="0.3"><strong class="pro-label">Stir the ink</strong></uv-ink-smoke>
  `,
})
export class Example {

}
