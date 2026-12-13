// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { KanbanBoard } from '@registry/angular/kanban-board'
import { useLog } from '../../components/angular/log'
import { kanbanColumns, boardPeople } from '../items'

@Component({
  selector: 'demo-kanban-board',
  imports: [KanbanBoard],
  template: `
    <us-kanban-board [heading]="'Sprint 14'" [subheading]="'Drag cards between columns.'" [columns]="kanbanColumns" [people]="boardPeople" (move)="onMove($event)"></us-kanban-board>
  `,
})
export class Example {
  protected readonly kanbanColumns = kanbanColumns
  protected readonly boardPeople = boardPeople
  protected readonly log = useLog()
  protected onMove(e: any) {
    this.log(`${e.card}: ${e.from} → ${e.to}`)
  }
}
