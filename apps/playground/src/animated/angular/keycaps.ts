// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Keycaps } from '@registry-pro/angular/keycaps'

@Component({
  selector: 'demo-keycaps',
  imports: [Keycaps],
  template: `
    <uv-keycaps><strong class="pro-label">Type something</strong></uv-keycaps>
  `,
})
export class Example {

}
