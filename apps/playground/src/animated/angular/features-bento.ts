// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FeaturesBento } from '@registry/angular/features-bento'
import { bentoTiles } from '../items'

@Component({
  selector: 'demo-features-bento',
  imports: [FeaturesBento],
  template: `
    <uv-features-bento [title]="'Built for the details'" [subtitle]="'The parts of a UI kit you usually have to write yourself.'" [items]="bentoTiles"></uv-features-bento>
  `,
})
export class Example {
  protected readonly bentoTiles = bentoTiles
}
