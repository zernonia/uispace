// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { PhoneInput } from '@registry/angular/phone-input'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-phone-input--empty',
  imports: [PhoneInput],
  template: `
    <div class="demo-scene scene-field">
      <b>Reservation phone</b>
      <us-phone-input [value]="phone()" [country]="'FR'" [preferred]="['MY', 'SG', 'GB', 'US']" [label]="'Mobile number'" (valueChange)="onValueChange($event)"></us-phone-input>
      <span class="scene-hint">We only call if we’re running late.</span>
    </div>
  `,
})
export class Example {
  protected readonly phone = signal('')
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.phone.set(e.value)
    this.log(`${e.value || "Empty"}${e.valid ? ", valid" : ""}`)
  }
}
