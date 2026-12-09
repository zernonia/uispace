// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { RetroTv } from '@registry-pro/angular/retro-tv'

@Component({
  selector: 'demo-retro-tv--slow',
  imports: [RetroTv],
  template: `
    <uv-retro-tv [speed]="0.3"><strong class="pro-label">Change the channel</strong></uv-retro-tv>
  `,
})
export class Example {

}
