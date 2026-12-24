// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { RatioSlider } from '@registry/angular/ratio-slider'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-ratio-slider--coffee',
  imports: [RatioSlider],
  template: `
    <div class="demo-scene scene-coffee">
      <span class="scene-who"><b>☕ Your blend</b><small>Slide between a rich and a light roast</small></span>
      <us-ratio-slider [value]="30" [leftLabel]="'Espresso'" [rightLabel]="'Milk'" [step]="5" [sound]="true" (change)="onChange($event)"></us-ratio-slider>
    </div>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`${e.left}% / ${e.right}%`)
  }
}
