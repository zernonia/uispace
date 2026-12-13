// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { LightRibbons } from '@registry-pro/angular/light-ribbons'

@Component({
  selector: 'demo-light-ribbons--colors',
  imports: [LightRibbons],
  template: `
    <us-light-ribbons [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Bend the light</strong></us-light-ribbons>
  `,
})
export class Example {

}
