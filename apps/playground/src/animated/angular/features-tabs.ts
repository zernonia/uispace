// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FeaturesTabs } from '@registry/angular/features-tabs'
import { featureTabs } from '../items'

@Component({
  selector: 'demo-features-tabs',
  imports: [FeaturesTabs],
  template: `
    <uv-features-tabs [title]="'One library, every surface'" [subtitle]="'Pick a tab or let it play.'" [items]="featureTabs"></uv-features-tabs>
  `,
})
export class Example {
  protected readonly featureTabs = featureTabs
}
