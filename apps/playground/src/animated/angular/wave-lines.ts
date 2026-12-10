// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { WaveLines } from '@registry/angular/wave-lines'

@Component({
  selector: 'demo-wave-lines',
  imports: [WaveLines],
  template: `
    <uv-wave-lines><strong class="scene-label">Lines that listen</strong></uv-wave-lines>
  `,
})
export class Example {

}
