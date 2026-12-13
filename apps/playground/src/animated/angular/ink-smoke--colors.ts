// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { InkSmoke } from '@registry-pro/angular/ink-smoke'

@Component({
  selector: 'demo-ink-smoke--colors',
  imports: [InkSmoke],
  template: `
    <us-ink-smoke [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Stir the ink</strong></us-ink-smoke>
  `,
})
export class Example {

}
