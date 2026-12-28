// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SlideToConfirm } from '@registry/angular/slide-to-confirm'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-slide-to-confirm',
  imports: [SlideToConfirm],
  template: `
    <div class="demo-scene scene-pay">
      <span class="scene-who"><b>Ferry, two bikes</b><small>Saturday, 12:15 from Halden</small></span><strong class="scene-sum">€38.00</strong>
      <us-slide-to-confirm [label]="'Slide to pay'" [doneLabel]="'Paid. See you on board'" (confirm)="onConfirm($event)"></us-slide-to-confirm>
    </div>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onConfirm(e: any) {
    this.log(`Paid €38.00`)
  }
}
