// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { JellyCube } from '@registry-pro/angular/jelly-cube'

@Component({
  selector: 'demo-jelly-cube--slow',
  imports: [JellyCube],
  template: `
    <uv-jelly-cube [speed]="0.3"><strong class="pro-label">Poke the jelly</strong></uv-jelly-cube>
  `,
})
export class Example {

}
