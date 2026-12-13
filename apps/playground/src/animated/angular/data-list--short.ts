// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DataList } from '@registry/angular/data-list'
import { dataEntries } from '../items'

@Component({
  selector: 'demo-data-list--short',
  imports: [DataList],
  template: `
    <us-data-list [items]="dataEntries.slice(0, 2)"></us-data-list>
  `,
})
export class Example {
  protected readonly dataEntries = dataEntries
}
