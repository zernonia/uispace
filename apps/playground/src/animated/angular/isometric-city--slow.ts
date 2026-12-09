// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { IsometricCity } from '@registry-pro/angular/isometric-city'

@Component({
  selector: 'demo-isometric-city--slow',
  imports: [IsometricCity],
  template: `
    <uv-isometric-city [speed]="0.3"><strong class="pro-label">Light up the city</strong></uv-isometric-city>
  `,
})
export class Example {

}
