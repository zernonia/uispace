// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FilterBuilder } from '@registry/angular/filter-builder'
import { useLog } from '../../components/angular/log'
import { filterFields, filterStart, filterFlat } from '../items'

@Component({
  selector: 'demo-filter-builder--flat',
  imports: [FilterBuilder],
  template: `
    <us-filter-builder [fields]="filterFields" [value]="filterFlat" [depth]="1" (valueChange)="onValueChange($event)"></us-filter-builder>
  `,
})
export class Example {
  protected readonly filterFields = filterFields
  protected readonly filterStart = filterStart
  protected readonly filterFlat = filterFlat
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.log(`${e.count} rules, joined by ${e.value.join}`)
  }
}
