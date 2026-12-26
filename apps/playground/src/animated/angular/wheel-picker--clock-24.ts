// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { WheelPicker } from '@registry/angular/wheel-picker'
import { useLog } from '../../components/angular/log'
import { wakeColumns, wakeColumns24 } from '../items'

@Component({
  selector: 'demo-wheel-picker--clock-24',
  imports: [WheelPicker],
  template: `
    <div class="demo-scene scene-wheel">
      <span class="scene-who"><b>Night train</b><small>Leave the platform at</small></span>
      <us-wheel-picker [columns]="wakeColumns24" [value]="time()" [label]="'Departure'" (valueChange)="onValueChange($event)"></us-wheel-picker>
    </div>
  `,
})
export class Example {
  protected readonly wakeColumns = wakeColumns
  protected readonly wakeColumns24 = wakeColumns24
  protected readonly time = signal(['22', '48'])
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.time.set(e.value)
    this.log(`Alarm at ${e.value[0]}:${e.value[1]} ${e.value[2]}`)
  }
}
