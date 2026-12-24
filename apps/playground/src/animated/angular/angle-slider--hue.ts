// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { AngleSlider } from '@registry/angular/angle-slider'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-angle-slider--hue',
  imports: [AngleSlider],
  template: `
    <div class="demo-scene scene-ring">
      <span class="scene-who"><b>Hue</b><small>200° is a clear blue</small></span>
      <us-angle-slider [value]="200" [step]="5" (valueChange)="onValueChange($event)"></us-angle-slider>
    </div>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.log(`${e.value}°`)
  }
}
