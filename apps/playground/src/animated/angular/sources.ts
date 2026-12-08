// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Sources } from '@registry/angular/sources'
import { sourceLinks } from '../items'

@Component({
  selector: 'demo-sources',
  imports: [Sources],
  template: `
    <uv-sources [items]="sourceLinks"></uv-sources>
  `,
})
export class Example {
  protected readonly sourceLinks = sourceLinks
}
