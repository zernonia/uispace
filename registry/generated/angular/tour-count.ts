// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// Which step this is: 2 of 4.

// Goes inside <us-tour-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { TourRoot } from './tour-root'

@Component({
  selector: 'us-tour-count',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="tour-count">{{ state().number }} of {{ state().count }}</div>
  `,
})
export class TourCount {

  protected readonly state = inject(TourRoot).state
}
