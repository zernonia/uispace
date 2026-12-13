// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CodeRain } from '@registry-pro/angular/code-rain'

@Component({
  selector: 'demo-code-rain--colors',
  imports: [CodeRain],
  template: `
    <us-code-rain [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Hold to flood</strong></us-code-rain>
  `,
})
export class Example {

}
