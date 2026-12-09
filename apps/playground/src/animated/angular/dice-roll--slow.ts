// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DiceRoll } from '@registry-pro/angular/dice-roll'

@Component({
  selector: 'demo-dice-roll--slow',
  imports: [DiceRoll],
  template: `
    <uv-dice-roll [speed]="0.3"><strong class="pro-label">Roll the dice</strong></uv-dice-roll>
  `,
})
export class Example {

}
