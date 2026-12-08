// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Typewriter } from '@registry/angular/typewriter'
import { phrases } from '../items'

@Component({
  selector: 'demo-typewriter',
  imports: [Typewriter],
  template: `
    <div class="demo-scene scene-hero">
      <small class="scene-eyebrow">Write it once</small>
      <uv-typewriter [words]="phrases"></uv-typewriter>
    </div>
  `,
})
export class Example {
  protected readonly phrases = phrases
}
