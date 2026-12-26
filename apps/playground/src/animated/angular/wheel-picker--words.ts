// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { WheelPicker } from '@registry/angular/wheel-picker'
import { useLog } from '../../components/angular/log'
import { wakeColumns, tripColumns } from '../items'

@Component({
  selector: 'demo-wheel-picker--words',
  imports: [WheelPicker],
  template: `
    <div class="demo-scene scene-wheel">
      <span class="scene-who"><b>Book a table</b><small>We hold it for fifteen minutes</small></span>
      <us-wheel-picker [columns]="tripColumns" [value]="time()" [label]="'Booking'" (valueChange)="onValueChange($event)"></us-wheel-picker>
    </div>
  `,
})
export class Example {
  protected readonly wakeColumns = wakeColumns
  protected readonly tripColumns = tripColumns
  protected readonly time = signal(['saturday', 'dinner'])
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.time.set(e.value)
    this.log(`${e.value[0]}, ${e.value[1]}`)
  }
}
