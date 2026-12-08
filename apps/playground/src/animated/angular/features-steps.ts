// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FeaturesSteps } from '@registry/angular/features-steps'
import { howSteps } from '../items'

@Component({
  selector: 'demo-features-steps',
  imports: [FeaturesSteps],
  template: `
    <uv-features-steps [title]="'From install to shipped in three steps'" [subtitle]="'No config files, no build plugins.'" [items]="howSteps"></uv-features-steps>
  `,
})
export class Example {
  protected readonly howSteps = howSteps
}
