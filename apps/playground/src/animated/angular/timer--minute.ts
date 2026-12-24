// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Timer } from '@registry/angular/timer'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-timer--minute',
  imports: [Timer],
  template: `
    <div class="demo-scene scene-ring">
      <span class="scene-who"><b>🧘 Breathe</b><small>In for four, out for six</small></span>
      <us-timer [duration]="60" (complete)="onComplete($event)"></us-timer>
    </div>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onComplete(e: any) {
    this.log(`${e.duration}s are up`)
  }
}
