// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { AngleSlider } from '@registry/angular/angle-slider'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-angle-slider--snapped',
  imports: [AngleSlider],
  template: `
    <us-angle-slider [value]="90" [step]="15" (valueChange)="onValueChange($event)"></us-angle-slider>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.log(`${e.value}°`)
  }
}
