// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CompareSlider } from '@registry/angular/compare-slider'

@Component({
  selector: 'demo-compare-slider--end',
  imports: [CompareSlider],
  template: `
    <uv-compare-slider [position]="80"><div slot="before" class="compare-demo compare-demo-before"><b>Before</b></div><div slot="after" class="compare-demo compare-demo-after"><b>After</b></div></uv-compare-slider>
  `,
})
export class Example {

}
