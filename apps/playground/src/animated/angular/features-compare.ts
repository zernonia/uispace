// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FeaturesCompare } from '@registry/angular/features-compare'
import { compareFeatures } from '../items'

@Component({
  selector: 'demo-features-compare',
  imports: [FeaturesCompare],
  template: `
    <us-features-compare [heading]="'Why teams switch'" [subheading]="'The same components, minus the glue code.'" [us]="'uispace'" [them]="'A typical kit'" [rows]="compareFeatures"></us-features-compare>
  `,
})
export class Example {
  protected readonly compareFeatures = compareFeatures
}
