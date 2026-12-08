// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ToggleGroup } from '@registry/angular/toggle-group'
import { useLog } from '../../components/angular/log'
import { alignOptions } from '../items'

@Component({
  selector: 'demo-toggle-group--multiple',
  imports: [ToggleGroup],
  template: `
    <uv-toggle-group [items]="alignOptions" [multiple]="true" (valueChange)="onValueChange($event)"></uv-toggle-group>
  `,
})
export class Example {
  protected readonly alignOptions = alignOptions
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.log(`Aligned ${e.value.join(', ')}`)
  }
}
