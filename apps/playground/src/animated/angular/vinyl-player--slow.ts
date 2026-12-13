// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { VinylPlayer } from '@registry-pro/angular/vinyl-player'

@Component({
  selector: 'demo-vinyl-player--slow',
  imports: [VinylPlayer],
  template: `
    <us-vinyl-player [speed]="0.3"><strong class="pro-label">Drop the needle</strong></us-vinyl-player>
  `,
})
export class Example {

}
