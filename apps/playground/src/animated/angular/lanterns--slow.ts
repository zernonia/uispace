// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Lanterns } from '@registry-pro/angular/lanterns'

@Component({
  selector: 'demo-lanterns--slow',
  imports: [Lanterns],
  template: `
    <uv-lanterns [speed]="0.3"><strong class="pro-label">Release a lantern</strong></uv-lanterns>
  `,
})
export class Example {

}
