// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Kanban } from '@registry/angular/kanban'
import { useLog } from '../../components/angular/log'
import { kanbanColumns } from '../items'

@Component({
  selector: 'demo-kanban--two',
  imports: [Kanban],
  template: `
    <uv-kanban [columns]="kanbanColumns.slice(0, 2)" (move)="onMove($event)"></uv-kanban>
  `,
})
export class Example {
  protected readonly kanbanColumns = kanbanColumns
  protected readonly log = useLog()
  protected onMove(e: any) {
    this.log(`${e.card.title} → ${e.to}`)
  }
}
