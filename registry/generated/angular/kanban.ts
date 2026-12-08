// Generated from registry/kanban/kanban.spec.mjs: edit the spec, then run `pnpm generate`.
// Columns of cards you drag within and between columns; the others make room with a spring. Space and arrows work too.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createKanban, type KanbanColumn, type KanbanCard } from '@uiverse/core/kanban'

@Component({
  selector: 'uv-kanban',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="kanban">
      @for (column of state().columns; track column.id) {
        <section data-slot="kanban-column" [attr.data-id]="column.id" [attr.aria-label]="column.title">
          <header data-slot="kanban-column-head">
            <span>{{ column.title }}</span>
            <span data-slot="kanban-count">{{ column.cards.length }}</span>
          </header>
          <div data-slot="kanban-cards">
            @for (card of column.cards; track card.id) {
              <div data-slot="kanban-card" tabindex="0" role="button" [attr.data-id]="card.id" [attr.aria-label]="card.title" [attr.data-dragging]="state().dragging === card.id ? '' : undefined" [attr.data-lifted]="state().lifted === card.id ? '' : undefined" [attr.aria-pressed]="state().lifted === card.id ? 'true' : 'false'">
                <span data-slot="kanban-card-title">{{ card.title }}</span>
                @if (card.tag) {
                  <span data-slot="kanban-card-tag">{{ card.tag ?? '' }}</span>
                }
              </div>
            }
          </div>
        </section>
      }
    </div>
  `,
})
export class Kanban {
  readonly columns = input.required<KanbanColumn[]>()
  readonly move = output<{ card: KanbanCard; from: string; to: string; index: number }>()

  protected readonly controller = createKanban({
    columns: [] as KanbanColumn[],
    onMove: (event) => this.move.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColumns(this.columns()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="kanban"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
