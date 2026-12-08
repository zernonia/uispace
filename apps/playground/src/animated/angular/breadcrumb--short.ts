// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Breadcrumb } from '@registry/angular/breadcrumb'
import { crumbs } from '../items'

@Component({
  selector: 'demo-breadcrumb--short',
  imports: [Breadcrumb],
  template: `
    <uv-breadcrumb [items]="crumbs" [max]="2"></uv-breadcrumb>
  `,
})
export class Example {
  protected readonly crumbs = crumbs
}
