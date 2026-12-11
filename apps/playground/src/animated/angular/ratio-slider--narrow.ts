// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { RatioSlider } from '@registry/angular/ratio-slider'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-ratio-slider--narrow',
  imports: [RatioSlider],
  template: `
    <uv-ratio-slider [value]="92" [leftLabel]="'Stocks'" [rightLabel]="'Bonds'" (change)="onChange($event)"></uv-ratio-slider>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`${e.left}% / ${e.right}%`)
  }
}
