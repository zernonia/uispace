// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Spotlight } from '@registry/angular/spotlight'
import { features } from '../items'

@Component({
  selector: 'demo-spotlight',
  imports: [Spotlight],
  template: `
    <us-spotlight [items]="features"></us-spotlight>
  `,
})
export class Example {
  protected readonly features = features
}
