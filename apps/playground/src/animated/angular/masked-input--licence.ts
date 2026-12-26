// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { MaskedInput } from '@registry/angular/masked-input'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-masked-input--licence',
  imports: [MaskedInput],
  template: `
    <div class="demo-scene scene-field">
      <b>Licence key</b>
      <us-masked-input [value]="typed()" [label]="'Licence key'" [mask]="'****-****-****'" (valueChange)="onValueChange($event)"></us-masked-input>
      <span class="scene-hint">Letters turn to capitals on their own.</span>
    </div>
  `,
})
export class Example {
  protected readonly typed = signal('k7qp-2m')
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.typed.set(e.value)
    this.log(`${e.value}${e.complete ? ", complete" : ""}`)
  }
}
