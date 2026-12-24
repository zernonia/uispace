// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Tour } from '@registry/angular/tour'
import { useLog } from '../../components/angular/log'
import { tourSteps } from '../items'

@Component({
  selector: 'demo-tour',
  imports: [Tour],
  template: `
    <us-tour [steps]="tourSteps" (finish)="onFinish($event)"><div class="tour-demo"><span class="tour-demo-logo">◆</span><span class="tour-demo-search">Search…</span><button class="tour-demo-new" type="button">+ New</button><span class="tour-demo-avatar" data-who="ada"></span><span class="tour-demo-grid"><i></i><i></i><i></i></span></div></us-tour>
  `,
})
export class Example {
  protected readonly tourSteps = tourSteps
  protected readonly log = useLog()
  protected onFinish(e: any) {
    this.log(e.completed ? 'Tour finished' : 'Tour skipped')
  }
}
