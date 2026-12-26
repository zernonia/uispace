// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { MaskedInput } from '@registry/angular/masked-input'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-masked-input',
  imports: [MaskedInput],
  template: `
    <div class="demo-scene scene-field">
      <b>Card number</b>
      <us-masked-input [value]="typed()" [preset]="'card'" [label]="'Card number'" (valueChange)="onValueChange($event)"></us-masked-input>
      <span class="scene-hint">Type or paste it any way you like. Edit the middle: the caret stays put.</span>
    </div>
  `,
})
export class Example {
  protected readonly typed = signal('4242 4242 42')
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.typed.set(e.value)
    this.log(`${e.raw.length} digits${e.complete ? ", complete" : ""}`)
  }
}
