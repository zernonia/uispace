// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { RainGlass } from '@registry-pro/angular/rain-glass'

@Component({
  selector: 'demo-rain-glass--slow',
  imports: [RainGlass],
  template: `
    <uv-rain-glass [speed]="0.3"><strong class="pro-label">Wipe the glass</strong></uv-rain-glass>
  `,
})
export class Example {

}
