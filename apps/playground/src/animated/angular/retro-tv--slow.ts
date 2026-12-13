// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { RetroTv } from '@registry-pro/angular/retro-tv'

@Component({
  selector: 'demo-retro-tv--slow',
  imports: [RetroTv],
  template: `
    <us-retro-tv [speed]="0.3"><strong class="pro-label">Change the channel</strong></us-retro-tv>
  `,
})
export class Example {

}
