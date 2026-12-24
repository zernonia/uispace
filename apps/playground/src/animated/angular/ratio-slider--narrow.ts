// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { RatioSlider } from '@registry/angular/ratio-slider'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-ratio-slider--narrow',
  imports: [RatioSlider],
  template: `
    <div class="demo-scene scene-coffee scene-funds">
      <span class="scene-who"><b>Your portfolio</b><small>How it is split today</small></span>
      <us-ratio-slider [value]="92" [leftLabel]="'Stocks'" [rightLabel]="'Bonds'" (change)="onChange($event)"></us-ratio-slider>
    </div>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`${e.left}% / ${e.right}%`)
  }
}
