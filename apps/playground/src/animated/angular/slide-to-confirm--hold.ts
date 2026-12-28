// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SlideToConfirm } from '@registry/angular/slide-to-confirm'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-slide-to-confirm--hold',
  imports: [SlideToConfirm],
  template: `
    <div class="demo-scene ">
      <span class="scene-who"><b>Iceland, 2024</b><small>214 photos, 3.1 GB</small></span>
      <us-slide-to-confirm [label]="'Hold to delete 214 photos'" [doneLabel]="'Deleted'" [mode]="'hold'" [tone]="'danger'" (confirm)="onConfirm($event)"></us-slide-to-confirm>
    </div>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onConfirm(e: any) {
    this.log(`Deleted`)
  }
}
