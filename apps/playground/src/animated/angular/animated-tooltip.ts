// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { AnimatedTooltip } from '@registry/angular/animated-tooltip'
import { tooltipPeople } from '../items'

@Component({
  selector: 'demo-animated-tooltip',
  imports: [AnimatedTooltip],
  template: `
    <us-animated-tooltip [items]="tooltipPeople"></us-animated-tooltip>
  `,
})
export class Example {
  protected readonly tooltipPeople = tooltipPeople
}
