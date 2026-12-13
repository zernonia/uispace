// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Timer } from '@registry/angular/timer'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-timer--pomodoro',
  imports: [Timer],
  template: `
    <us-timer [duration]="1500" (complete)="onComplete($event)"></us-timer>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onComplete(e: any) {
    this.log(`${e.duration}s are up`)
  }
}
