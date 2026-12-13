// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FeaturesScroll } from '@registry/angular/features-scroll'
import { scrollFeatures } from '../items'

@Component({
  selector: 'demo-features-scroll',
  imports: [FeaturesScroll],
  template: `
    <us-features-scroll [heading]="'From sketch to shipped in one afternoon'" [subheading]="'Scroll through how a component goes from an idea to six frameworks.'" [items]="scrollFeatures"></us-features-scroll>
  `,
})
export class Example {
  protected readonly scrollFeatures = scrollFeatures
}
