// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that starts the tour, shown while it isn’t running. Its children are its label.
// Content: children of <us-tour-start>
// Goes inside <us-tour-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { TourRoot } from './tour-root'

@Component({
  selector: 'us-tour-start',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    @if (!state().open) {
      <button type="button" data-slot="tour-start" (click)="controller.start()">
        <ng-content>
          Take the tour
        </ng-content>
      </button>
    }
  `,
})
export class TourStart {

  protected readonly controller = inject(TourRoot).controller
  protected readonly state = inject(TourRoot).state
}
