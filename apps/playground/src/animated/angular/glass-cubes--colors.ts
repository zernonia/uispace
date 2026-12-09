// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { GlassCubes } from '@registry-pro/angular/glass-cubes'

@Component({
  selector: 'demo-glass-cubes--colors',
  imports: [GlassCubes],
  template: `
    <uv-glass-cubes [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Scatter the glass</strong></uv-glass-cubes>
  `,
})
export class Example {

}
