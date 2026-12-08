// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CodeRain } from '@registry-pro/angular/code-rain'

@Component({
  selector: 'demo-code-rain',
  imports: [CodeRain],
  template: `
    <uv-code-rain><strong class="pro-label">Hold to flood</strong></uv-code-rain>
  `,
})
export class Example {

}
