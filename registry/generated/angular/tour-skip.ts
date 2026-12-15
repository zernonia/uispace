// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// Ends the tour early (`finish` reports it not completed).
// Content: children of <us-tour-skip>
// Goes inside <us-tour-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { TourRoot } from './tour-root'

@Component({
  selector: 'us-tour-skip',
  host: { style: 'display: contents' },
  template: `
    <button type="button" data-slot="tour-skip" (click)="controller.close()">
      <ng-content>
        Skip
      </ng-content>
    </button>
  `,
})
export class TourSkip {

  protected readonly controller = inject(TourRoot).controller
}
