// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DeskLamp } from '@registry-pro/angular/desk-lamp'

@Component({
  selector: 'demo-desk-lamp--colors',
  imports: [DeskLamp],
  template: `
    <uv-desk-lamp [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Point the lamp</strong></uv-desk-lamp>
  `,
})
export class Example {

}
