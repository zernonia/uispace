// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FeaturesCompare } from '@registry/angular/features-compare'
import { compareFeatures } from '../items'

@Component({
  selector: 'demo-features-compare',
  imports: [FeaturesCompare],
  template: `
    <uv-features-compare [heading]="'Why teams switch'" [subheading]="'The same components, minus the glue code.'" [us]="'uiverse'" [them]="'A typical kit'" [rows]="compareFeatures"></uv-features-compare>
  `,
})
export class Example {
  protected readonly compareFeatures = compareFeatures
}
