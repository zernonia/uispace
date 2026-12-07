// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Typewriter } from '@registry/angular/typewriter'
import { phrases } from '../items'

@Component({
  selector: 'demo-typewriter',
  imports: [Typewriter],
  template: `
    <uv-typewriter [words]="phrases"></uv-typewriter>
  `,
})
export class Example {
  protected readonly phrases = phrases
}
