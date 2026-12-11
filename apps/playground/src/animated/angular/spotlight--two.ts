// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Spotlight } from '@registry/angular/spotlight'
import { features } from '../items'

@Component({
  selector: 'demo-spotlight--two',
  imports: [Spotlight],
  template: `
    <uv-spotlight [items]="features.slice(0, 2)"></uv-spotlight>
  `,
})
export class Example {
  protected readonly features = features
}
