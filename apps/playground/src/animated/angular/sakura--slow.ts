// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Sakura } from '@registry/angular/sakura'

@Component({
  selector: 'demo-sakura--slow',
  imports: [Sakura],
  template: `
    <uv-sakura [speed]="0.3"><strong class="scene-label">Make a breeze</strong></uv-sakura>
  `,
})
export class Example {

}
