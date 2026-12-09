// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Jellyfish } from '@registry-pro/angular/jellyfish'

@Component({
  selector: 'demo-jellyfish--slow',
  imports: [Jellyfish],
  template: `
    <uv-jellyfish [speed]="0.3"><strong class="pro-label">Follow the glow</strong></uv-jellyfish>
  `,
})
export class Example {

}
