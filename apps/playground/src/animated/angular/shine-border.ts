// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ShineBorder } from '@registry/angular/shine-border'

@Component({
  selector: 'demo-shine-border',
  imports: [ShineBorder],
  template: `
    <uv-shine-border><div class="shine-demo"><strong>Team, yearly</strong><span>$240 a year. Every framework.</span></div></uv-shine-border>
  `,
})
export class Example {

}
