// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { MaskedInput } from '@registry/angular/masked-input'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-masked-input--money',
  imports: [MaskedInput],
  template: `
    <div class="demo-scene scene-field">
      <b>Monthly budget</b>
      <us-masked-input [value]="typed()" [preset]="'money'" [label]="'Monthly budget'" [currency]="'EUR'" [locale]="'de-DE'" (valueChange)="onValueChange($event)"></us-masked-input>
      <span class="scene-hint">Euros, written the German way.</span>
    </div>
  `,
})
export class Example {
  protected readonly typed = signal('1250')
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.typed.set(e.value)
    this.log(`${e.raw || "Empty"}`)
  }
}
