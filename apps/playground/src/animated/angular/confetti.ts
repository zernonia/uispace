// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Confetti } from '@registry/angular/confetti'

@Component({
  selector: 'demo-confetti',
  imports: [Confetti],
  template: `
    <div class="demo-scene scene-success">
      <span class="scene-check">✓</span><span class="scene-who"><b>Payment received</b><small>$99 · uiverse Pro, lifetime</small></span>
      <uv-confetti><button type="button" data-slot="button" data-variant="solid">Celebrate</button></uv-confetti>
    </div>
  `,
})
export class Example {

}
