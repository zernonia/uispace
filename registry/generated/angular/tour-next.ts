// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// On to the next step, or Done on the last. Its children replace the label.
// Content: children of <us-tour-next>
// Goes inside <us-tour-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { TourRoot } from './tour-root'

@Component({
  selector: 'us-tour-next',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <button type="button" data-slot="tour-next" (click)="controller.next()">
      <ng-content>
        {{ state().last ? 'Done' : 'Next' }}
      </ng-content>
    </button>
  `,
})
export class TourNext {

  protected readonly controller = inject(TourRoot).controller
  protected readonly state = inject(TourRoot).state
}
