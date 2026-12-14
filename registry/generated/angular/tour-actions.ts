// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The row for Skip, Back and Next at the foot of the card.
// Content: children of <us-tour-actions>
// Goes inside <us-tour-root>, which it shares the controller with.
import { Component } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { TourRoot } from './tour-root'

@Component({
  selector: 'us-tour-actions',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="tour-actions">
      <ng-content>

      </ng-content>
    </div>
  `,
})
export class TourActions {
}
