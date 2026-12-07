// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Confetti } from '@registry/angular/confetti'

@Component({
  selector: 'demo-confetti',
  imports: [Confetti],
  template: `
    <uv-confetti><button type="button" data-slot="button" data-variant="solid">Celebrate</button></uv-confetti>
  `,
})
export class Example {

}
