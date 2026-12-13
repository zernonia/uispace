// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BlossomPicker } from '@registry/angular/blossom-picker'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-blossom-picker--warm',
  imports: [BlossomPicker],
  template: `
    <us-blossom-picker [hues]="[0, 12, 24, 36, 48, 60, 72, 84, 340, 320, 300, 350]" [pastels]="[20, 50, 80, 10]" (change)="onChange($event)"></us-blossom-picker>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`${e.hex} (petal ${e.index}, shade ${e.shade})`)
  }
}
