// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The spotlight and the card that glide from step to step, while the tour runs. Its children are the card.
// Content: children of <us-tour-popup>
// Goes inside <us-tour-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { TourRoot } from './tour-root'

@Component({
  selector: 'us-tour-popup',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    @if (state().open) {
      <div data-slot="tour-layer">
        <div data-slot="tour-spotlight" aria-hidden="true"></div>
        <div role="dialog" aria-modal="false" tabindex="-1" data-slot="tour-card" [attr.aria-label]="state().step?.title ?? 'Tour'">
          <ng-content>

          </ng-content>
        </div>
      </div>
    }
  `,
})
export class TourPopup {

  protected readonly state = inject(TourRoot).state
}
