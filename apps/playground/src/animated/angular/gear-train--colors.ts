// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { GearTrain } from '@registry-pro/angular/gear-train'

@Component({
  selector: 'demo-gear-train--colors',
  imports: [GearTrain],
  template: `
    <us-gear-train [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Drive the gears</strong></us-gear-train>
  `,
})
export class Example {

}
