// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { JellyCube } from '@registry-pro/angular/jelly-cube'

@Component({
  selector: 'demo-jelly-cube--colors',
  imports: [JellyCube],
  template: `
    <us-jelly-cube [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Poke the jelly</strong></us-jelly-cube>
  `,
})
export class Example {

}
