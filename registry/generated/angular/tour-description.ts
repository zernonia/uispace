// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The step’s text.

// Goes inside <us-tour-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { TourRoot } from './tour-root'

@Component({
  selector: 'us-tour-description',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <p data-slot="tour-body">{{ state().step?.body ?? '' }}</p>
  `,
})
export class TourDescription {

  protected readonly state = inject(TourRoot).state
}
