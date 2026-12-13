// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { LightRibbons } from '@registry-pro/angular/light-ribbons'

@Component({
  selector: 'demo-light-ribbons--slow',
  imports: [LightRibbons],
  template: `
    <us-light-ribbons [speed]="0.3"><strong class="pro-label">Bend the light</strong></us-light-ribbons>
  `,
})
export class Example {

}
