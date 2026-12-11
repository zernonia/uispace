// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SortableList } from '@registry/angular/sortable-list'
import { useLog } from '../../components/angular/log'
import { tracksList } from '../items'

@Component({
  selector: 'demo-sortable-list--short',
  imports: [SortableList],
  template: `
    <uv-sortable-list [items]="tracksList.slice(0, 3)" (reorder)="onReorder($event)"></uv-sortable-list>
  `,
})
export class Example {
  protected readonly tracksList = tracksList
  protected readonly log = useLog()
  protected onReorder(e: any) {
    this.log(`Moved ${e.item.label} to ${e.to + 1}`)
  }
}
