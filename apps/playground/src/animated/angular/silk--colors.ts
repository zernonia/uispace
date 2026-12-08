// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Silk } from '@registry-pro/angular/silk'

@Component({
  selector: 'demo-silk--colors',
  imports: [Silk],
  template: `
    <uv-silk [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Touch the fabric</strong></uv-silk>
  `,
})
export class Example {

}
