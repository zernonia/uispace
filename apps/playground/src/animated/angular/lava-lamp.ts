// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { LavaLamp } from '@registry-pro/angular/lava-lamp'

@Component({
  selector: 'demo-lava-lamp',
  imports: [LavaLamp],
  template: `
    <uv-lava-lamp><strong class="pro-label">Warm it up</strong></uv-lava-lamp>
  `,
})
export class Example {

}
