// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BlossomPicker } from '@registry/angular/blossom-picker'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-blossom-picker--closed',
  imports: [BlossomPicker],
  template: `
    <uv-blossom-picker [closed]="true" (change)="onChange($event)"></uv-blossom-picker>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`${e.hex} (petal ${e.index}, shade ${e.shade})`)
  }
}
