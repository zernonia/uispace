// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { LightRibbons } from '@registry-pro/angular/light-ribbons'

@Component({
  selector: 'demo-light-ribbons--slow',
  imports: [LightRibbons],
  template: `
    <uv-light-ribbons [speed]="0.3"><strong class="pro-label">Bend the light</strong></uv-light-ribbons>
  `,
})
export class Example {

}
