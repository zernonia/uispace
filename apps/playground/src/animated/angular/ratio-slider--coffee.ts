// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { RatioSlider } from '@registry/angular/ratio-slider'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-ratio-slider--coffee',
  imports: [RatioSlider],
  template: `
    <uv-ratio-slider [value]="30" [leftLabel]="'Espresso'" [rightLabel]="'Milk'" [step]="5" [sound]="true" (change)="onChange($event)"></uv-ratio-slider>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`${e.left}% / ${e.right}%`)
  }
}
