// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Jellyfish } from '@registry-pro/angular/jellyfish'

@Component({
  selector: 'demo-jellyfish--colors',
  imports: [Jellyfish],
  template: `
    <us-jellyfish [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Follow the glow</strong></us-jellyfish>
  `,
})
export class Example {

}
