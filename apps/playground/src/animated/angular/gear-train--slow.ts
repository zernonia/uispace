// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { GearTrain } from '@registry-pro/angular/gear-train'

@Component({
  selector: 'demo-gear-train--slow',
  imports: [GearTrain],
  template: `
    <uv-gear-train [speed]="0.3"><strong class="pro-label">Drive the gears</strong></uv-gear-train>
  `,
})
export class Example {

}
