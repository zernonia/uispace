// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { TourParts } from '@registry/angular/tour-parts'
import { useLog } from '../../components/angular/log'
import { tourSteps } from '../items'

@Component({
  selector: 'demo-tour--parts',
  imports: [TourParts],
  template: `
    <us-tour-root [steps]="tourSteps" (finish)="onFinish($event)">
      <div class="tour-demo"><span class="tour-demo-logo">◆</span><span class="tour-demo-search">Search…</span><button class="tour-demo-new" type="button">+ New</button><span class="tour-demo-avatar" data-who="ada"></span><span class="tour-demo-grid"><i></i><i></i><i></i></span></div>
      <us-tour-start>Show me around</us-tour-start>
      <us-tour-popup>
        <us-tour-title></us-tour-title>
        <us-tour-description></us-tour-description>
        <us-tour-actions>
          <us-tour-count></us-tour-count>
          <us-tour-skip></us-tour-skip>
          <us-tour-back></us-tour-back>
          <us-tour-next>Continue</us-tour-next>
        </us-tour-actions>
      </us-tour-popup>
    </us-tour-root>
  `,
})
export class Example {
  protected readonly tourSteps = tourSteps
  protected readonly log = useLog()
  protected onFinish(e: any) {
    this.log(e.completed ? 'Tour finished' : 'Tour skipped')
  }
}
