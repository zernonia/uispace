// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CodeRain } from '@registry-pro/angular/code-rain'

@Component({
  selector: 'demo-code-rain--slow',
  imports: [CodeRain],
  template: `
    <us-code-rain [speed]="0.3"><strong class="pro-label">Hold to flood</strong></us-code-rain>
  `,
})
export class Example {

}
