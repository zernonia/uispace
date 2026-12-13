// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { VinylPlayer } from '@registry-pro/angular/vinyl-player'

@Component({
  selector: 'demo-vinyl-player--colors',
  imports: [VinylPlayer],
  template: `
    <us-vinyl-player [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Drop the needle</strong></us-vinyl-player>
  `,
})
export class Example {

}
