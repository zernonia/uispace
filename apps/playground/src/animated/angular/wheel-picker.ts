// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { WheelPicker } from '@registry/angular/wheel-picker'
import { useLog } from '../../components/angular/log'
import { wakeColumns } from '../items'

@Component({
  selector: 'demo-wheel-picker',
  imports: [WheelPicker],
  template: `
    <div class="demo-scene scene-wheel">
      <span class="scene-who"><b>Wake up</b><small>Weekdays, before the kettle</small></span>
      <div data-slot="stack">
        <us-wheel-picker [columns]="wakeColumns" [value]="time()" [label]="'Wake-up time()'" (valueChange)="onValueChange($event)"></us-wheel-picker>
        <div data-slot="controls"><button type="button" (click)="time.set(time()[0] === '09' ? ['06', '45', 'AM'] : ['09', '30', 'AM'])">Sleep in</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly wakeColumns = wakeColumns
  protected readonly time = signal(['06', '45', 'AM'])
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.time.set(e.value)
    this.log(`Alarm at ${e.value[0]}:${e.value[1]} ${e.value[2]}`)
  }
}
