// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PendulumWave } from '@registry-pro/angular/pendulum-wave'

@Component({
  selector: 'demo-pendulum-wave--slow',
  imports: [PendulumWave],
  template: `
    <us-pendulum-wave [speed]="0.3"><strong class="pro-label">Let them swing</strong></us-pendulum-wave>
  `,
})
export class Example {

}
