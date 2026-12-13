// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Breadcrumb } from '@registry/angular/breadcrumb'
import { crumbs } from '../items'

@Component({
  selector: 'demo-breadcrumb--two',
  imports: [Breadcrumb],
  template: `
    <div class="demo-scene scene-page">
      <us-breadcrumb [items]="crumbs.slice(3)"></us-breadcrumb>
      <b class="scene-title">Data table</b><p class="scene-text">Sortable columns, row selection and a sticky header, in six frameworks.</p>
    </div>
  `,
})
export class Example {
  protected readonly crumbs = crumbs
}
