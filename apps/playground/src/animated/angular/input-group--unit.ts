// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { InputGroup } from '@registry/angular/input-group'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-input-group--unit',
  imports: [InputGroup],
  template: `
    <div class="demo-scene scene-field">
      <small class="scene-eyebrow">Your site address</small>
      <uv-input-group [placeholder]="'1200'" [type]="'number'" (valueChange)="onValueChange($event)"><span slot="suffix">px</span></uv-input-group>
      <p class="scene-hint">Lowercase letters, numbers and dashes. You can add your own domain later.</p>
    </div>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.log(`Width: ${e.value}px`)
  }
}
