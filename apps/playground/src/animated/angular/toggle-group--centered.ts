// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ToggleGroup } from '@registry/angular/toggle-group'
import { useLog } from '../../components/angular/log'
import { alignOptions } from '../items'

@Component({
  selector: 'demo-toggle-group--centered',
  imports: [ToggleGroup],
  template: `
    <div class="demo-scene scene-editor">
      <p class="scene-text">The quick brown fox jumps over the lazy dog, then files a bug about the dog.</p>
      <uv-toggle-group [items]="alignOptions" [value]="['center']" (valueChange)="onValueChange($event)"></uv-toggle-group>
    </div>
  `,
})
export class Example {
  protected readonly alignOptions = alignOptions
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.log(`Aligned ${e.value.join(', ')}`)
  }
}
