// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FeaturesLimelight } from '@registry/angular/features-limelight'
import { useLog } from '../../components/angular/log'
import { limelightFeatures } from '../items'

@Component({
  selector: 'demo-features-limelight',
  imports: [FeaturesLimelight],
  template: `
    <us-features-limelight [heading]="'Everything in one place'" [subheading]="'Pick a part of the app.'" [features]="limelightFeatures" (change)="onChange($event)"></us-features-limelight>
  `,
})
export class Example {
  protected readonly limelightFeatures = limelightFeatures
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`Feature ${e.id}`)
  }
}
