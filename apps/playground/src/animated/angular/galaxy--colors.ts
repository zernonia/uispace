// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Galaxy } from '@registry-pro/angular/galaxy'

@Component({
  selector: 'demo-galaxy--colors',
  imports: [Galaxy],
  template: `
    <uv-galaxy [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Tilt the disc</strong></uv-galaxy>
  `,
})
export class Example {

}
