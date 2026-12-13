// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { GlassCubes } from '@registry-pro/angular/glass-cubes'

@Component({
  selector: 'demo-glass-cubes--slow',
  imports: [GlassCubes],
  template: `
    <us-glass-cubes [speed]="0.3"><strong class="pro-label">Scatter the glass</strong></us-glass-cubes>
  `,
})
export class Example {

}
