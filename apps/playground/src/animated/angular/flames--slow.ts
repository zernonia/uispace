// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Flames } from '@registry-pro/angular/flames'

@Component({
  selector: 'demo-flames--slow',
  imports: [Flames],
  template: `
    <uv-flames [speed]="0.3"><strong class="pro-label">Hold to stoke</strong></uv-flames>
  `,
})
export class Example {

}
