// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { MaskedInput } from '@registry/angular/masked-input'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-masked-input--date',
  imports: [MaskedInput],
  template: `
    <div class="demo-scene scene-field">
      <b>Date of birth</b>
      <us-masked-input [value]="typed()" [preset]="'date'" [label]="'Date of birth'" (valueChange)="onValueChange($event)"></us-masked-input>
      <span class="scene-hint">Day first.</span>
    </div>
  `,
})
export class Example {
  protected readonly typed = signal('')
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.typed.set(e.value)
    this.log(`${e.value}`)
  }
}
