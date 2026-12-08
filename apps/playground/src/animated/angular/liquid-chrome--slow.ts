// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { LiquidChrome } from '@registry-pro/angular/liquid-chrome'

@Component({
  selector: 'demo-liquid-chrome--slow',
  imports: [LiquidChrome],
  template: `
    <uv-liquid-chrome [speed]="0.3"><strong class="pro-label">Press the metal</strong></uv-liquid-chrome>
  `,
})
export class Example {

}
