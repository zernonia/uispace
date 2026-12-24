// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ToggleGroup } from '@registry/angular/toggle-group'
import { useLog } from '../../components/angular/log'
import { alignOptions, styleOptions } from '../items'

@Component({
  selector: 'demo-toggle-group--multiple',
  imports: [ToggleGroup],
  template: `
    <div class="demo-scene scene-editor">
      <p class="scene-text">The quick brown fox jumps over the lazy dog, then files a bug about the dog.</p>
      <us-toggle-group [items]="styleOptions" [value]="['bold', 'italic']" [multiple]="true" (valueChange)="onValueChange($event)"></us-toggle-group>
    </div>
  `,
})
export class Example {
  protected readonly alignOptions = alignOptions
  protected readonly styleOptions = styleOptions
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.log(`Style: ${e.value.join(", ")}`)
  }
}
