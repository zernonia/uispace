// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FeaturesShowcase } from '@registry/angular/features-showcase'
import { ledgerShowcase } from '../items'

@Component({
  selector: 'demo-features-showcase',
  imports: [FeaturesShowcase],
  template: `
    <uv-features-showcase [eyebrow]="'Inside Tally'" [title]="'Everything between “sent” and “paid”'" [subtitle]="'Four screens you will actually use. The rest of the app stays out of the way.'" [items]="ledgerShowcase"></uv-features-showcase>
  `,
})
export class Example {
  protected readonly ledgerShowcase = ledgerShowcase
}
