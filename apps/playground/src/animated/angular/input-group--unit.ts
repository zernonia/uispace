// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { InputGroup } from '@registry/angular/input-group'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-input-group--unit',
  imports: [InputGroup],
  template: `
    <div class="demo-scene scene-field">
      <small class="scene-eyebrow">Canvas width</small>
      <us-input-group [placeholder]="'1200'" [type]="'number'" (valueChange)="onValueChange($event)"><span slot="suffix">px</span></us-input-group>
      <p class="scene-hint">Between 320 and 3840 pixels.</p>
    </div>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.log(`Width: ${e.value}px`)
  }
}
