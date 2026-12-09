// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FeaturesList } from '@registry/angular/features-list'
import { useLog } from '../../components/angular/log'
import { listFeatures } from '../items'

@Component({
  selector: 'demo-features-list',
  imports: [FeaturesList],
  template: `
    <uv-features-list [heading]="'Everything a component needs, nothing it doesn’t'" [subheading]="'Behaviour lives in one core; each framework gets a thin adapter that only mounts and updates.'" [eyebrow]="'Under the hood'" [items]="listFeatures" [button]="'Read the architecture'" (action)="onAction($event)"></uv-features-list>
  `,
})
export class Example {
  protected readonly listFeatures = listFeatures
  protected readonly log = useLog()
  protected onAction(e: any) {
    this.log('Architecture')
  }
}
