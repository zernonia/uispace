// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Sakura } from '@registry/angular/sakura'

@Component({
  selector: 'demo-sakura--colors',
  imports: [Sakura],
  template: `
    <uv-sakura [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="scene-label">Make a breeze</strong></uv-sakura>
  `,
})
export class Example {

}
