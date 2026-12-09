// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Sakura } from '@registry-pro/angular/sakura'

@Component({
  selector: 'demo-sakura--colors',
  imports: [Sakura],
  template: `
    <uv-sakura [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Make a breeze</strong></uv-sakura>
  `,
})
export class Example {

}
