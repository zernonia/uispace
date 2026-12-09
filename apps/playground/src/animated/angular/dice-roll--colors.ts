// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DiceRoll } from '@registry-pro/angular/dice-roll'

@Component({
  selector: 'demo-dice-roll--colors',
  imports: [DiceRoll],
  template: `
    <uv-dice-roll [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Roll the dice</strong></uv-dice-roll>
  `,
})
export class Example {

}
