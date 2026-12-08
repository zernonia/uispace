// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BarList } from '@registry/angular/bar-list'
import { topPages } from '../items'

@Component({
  selector: 'demo-bar-list',
  imports: [BarList],
  template: `
    <uv-bar-list [data]="topPages" [valueLabel]="'views'"></uv-bar-list>
  `,
})
export class Example {
  protected readonly topPages = topPages
}
