// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Kanban } from '@registry/angular/kanban'
import { useLog } from '../../components/angular/log'
import { kanbanColumns } from '../items'

@Component({
  selector: 'demo-kanban--own-cards',
  imports: [Kanban],
  template: `
    <us-kanban [columns]="kanbanColumns" (move)="onMove($event)"><ng-template #card let-item><span data-slot="kanban-card-title">{{ item.title }}</span><span class="kanban-own-meta"><i>{{ item.tag }}</i>#{{ item.id }}</span></ng-template><ng-template #header let-item><b class="kanban-own-head">{{ item.title }}</b><span data-slot="kanban-count">{{ item.cards.length }}</span></ng-template></us-kanban>
  `,
})
export class Example {
  protected readonly kanbanColumns = kanbanColumns
  protected readonly log = useLog()
  protected onMove(e: any) {
    this.log(`${e.card.title} → ${e.to}`)
  }
}
