// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Starfield } from '@registry-pro/angular/starfield'

@Component({
  selector: 'demo-starfield--color',
  imports: [Starfield],
  template: `
    <uv-starfield [color]="'#f472b6'"><strong class="pro-label">Hold to warp</strong></uv-starfield>
  `,
})
export class Example {

}
