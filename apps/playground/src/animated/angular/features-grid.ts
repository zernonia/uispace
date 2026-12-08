// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FeaturesGrid } from '@registry/angular/features-grid'
import { featureList } from '../items'

@Component({
  selector: 'demo-features-grid',
  imports: [FeaturesGrid],
  template: `
    <uv-features-grid [title]="'Everything moves the way it should'" [subtitle]="'Springs, gestures and physics, shared across every framework.'" [items]="featureList"></uv-features-grid>
  `,
})
export class Example {
  protected readonly featureList = featureList
}
