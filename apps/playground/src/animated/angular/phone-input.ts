// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { PhoneInput } from '@registry/angular/phone-input'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-phone-input',
  imports: [PhoneInput],
  template: `
    <div class="demo-scene scene-field">
      <b>Mobile number</b>
      <us-phone-input [value]="phone()" [country]="'MY'" [preferred]="['MY', 'SG', 'GB', 'US']" [label]="'Mobile number'" (valueChange)="onValueChange($event)"></us-phone-input>
      <span class="scene-hint">Try pasting +44 7700 900123: the country follows.</span>
    </div>
  `,
})
export class Example {
  protected readonly phone = signal('+60123456789')
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.phone.set(e.value)
    this.log(`${e.value || "Empty"}${e.valid ? ", valid" : ""}`)
  }
}
