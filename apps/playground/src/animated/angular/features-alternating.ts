// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FeaturesAlternating } from '@registry/angular/features-alternating'
import { featureRows } from '../items'

@Component({
  selector: 'demo-features-alternating',
  imports: [FeaturesAlternating],
  template: `
    <uv-features-alternating [heading]="'Built for the details'" [items]="featureRows"></uv-features-alternating>
  `,
})
export class Example {
  protected readonly featureRows = featureRows
}
