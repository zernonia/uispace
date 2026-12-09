// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PendulumWave } from '@registry-pro/angular/pendulum-wave'

@Component({
  selector: 'demo-pendulum-wave--colors',
  imports: [PendulumWave],
  template: `
    <uv-pendulum-wave [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Let them swing</strong></uv-pendulum-wave>
  `,
})
export class Example {

}
