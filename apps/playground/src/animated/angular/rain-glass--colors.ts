// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { RainGlass } from '@registry-pro/angular/rain-glass'

@Component({
  selector: 'demo-rain-glass--colors',
  imports: [RainGlass],
  template: `
    <uv-rain-glass [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Wipe the glass</strong></uv-rain-glass>
  `,
})
export class Example {

}
