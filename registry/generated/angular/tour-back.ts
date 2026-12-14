// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// Back a step; hidden on the first. Its children are its label.
// Content: children of <us-tour-back>
// Goes inside <us-tour-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { TourRoot } from './tour-root'

@Component({
  selector: 'us-tour-back',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    @if (!state().first) {
      <button type="button" data-slot="tour-back" (click)="controller.back()">
        <ng-content>
          Back
        </ng-content>
      </button>
    }
  `,
})
export class TourBack {

  protected readonly controller = inject(TourRoot).controller
  protected readonly state = inject(TourRoot).state
}
