// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DataList } from '@registry/angular/data-list'
import { dataEntries } from '../items'

@Component({
  selector: 'demo-data-list',
  imports: [DataList],
  template: `
    <uv-data-list [items]="dataEntries"></uv-data-list>
  `,
})
export class Example {
  protected readonly dataEntries = dataEntries
}
