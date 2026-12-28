// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { SlideToConfirm } from '@registry/angular/slide-to-confirm'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-slide-to-confirm--status',
  imports: [SlideToConfirm],
  template: `
    <div class="demo-scene scene-pay">
      <span class="scene-who"><b>Ferry, two bikes</b><small>Saturday, 12:15 from Halden</small></span><strong class="scene-sum">€38.00</strong>
      <div data-slot="stack">
        <us-slide-to-confirm [label]="'Slide to pay'" [doneLabel]="'Paid'" [status]="now()" [failedLabel]="'Card declined'" (confirm)="onConfirm($event)"></us-slide-to-confirm>
        <div data-slot="controls"><button type="button" (click)="now.set('done')">It went through</button><button type="button" (click)="now.set('failed')">It failed</button><button type="button" (click)="now.set('idle')">Again</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly now = signal('idle')
  protected readonly log = useLog()
  protected onConfirm(e: any) {
    this.now.set('pending')
    this.log(`Paid €38.00`)
  }
}
