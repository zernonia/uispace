// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { InputGroup } from '@registry/angular/input-group'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-input-group',
  imports: [InputGroup],
  template: `
    <div class="demo-scene scene-field">
      <small class="scene-eyebrow">Your site address</small>
      <uv-input-group [placeholder]="'my-site'" (valueChange)="onValueChange($event)"><span slot="prefix">https://</span><span slot="suffix">.uiverse.dev</span></uv-input-group>
      <p class="scene-hint">Lowercase letters, numbers and dashes. You can add your own domain later.</p>
    </div>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.log(`Address: ${e.value}`)
  }
}
