// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { RainGlass } from '@registry-pro/angular/rain-glass'

@Component({
  selector: 'demo-rain-glass--slow',
  imports: [RainGlass],
  template: `
    <us-rain-glass [speed]="0.3"><strong class="pro-label">Wipe the glass</strong></us-rain-glass>
  `,
})
export class Example {

}
