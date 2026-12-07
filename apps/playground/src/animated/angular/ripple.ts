// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Ripple } from '@registry/angular/ripple'

@Component({
  selector: 'demo-ripple',
  imports: [Ripple],
  template: `
    <uv-ripple><button type="button" data-slot="button" data-variant="solid">Press and hold</button></uv-ripple>
  `,
})
export class Example {

}
