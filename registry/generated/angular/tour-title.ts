// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The step’s title.

// Goes inside <us-tour-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { TourRoot } from './tour-root'

@Component({
  selector: 'us-tour-title',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="tour-title">{{ state().step?.title ?? '' }}</div>
  `,
})
export class TourTitle {

  protected readonly state = inject(TourRoot).state
}
