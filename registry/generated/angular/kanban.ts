// Generated from registry/kanban/kanban.spec.mjs: edit the spec, then run `pnpm generate`.
// Columns of cards you drag within and between columns; the others make room with a spring. Space and arrows work too.
// Slot "card": <ng-template #card let-card>…</ng-template>
// Slot "header": <ng-template #header let-column>…</ng-template>
import { afterNextRender, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createKanban, type KanbanColumn, type KanbanCard } from '@uispace/core/kanban'

@Component({
  selector: 'us-kanban',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="kanban" data-us [attr.class]="hostClass()">
      @for (col of state().columns; track col.id) {
        <section data-slot="kanban-column" [attr.data-id]="col.id" [attr.aria-label]="col.title">
          <header data-slot="kanban-column-head">
            @if (headerTemplate(); as template) {
              <ng-container *ngTemplateOutlet="template; context: { $implicit: col }" />
            } @else {
              <span>{{ col.title }}</span>
              <span data-slot="kanban-count">{{ col.cards.length }}</span>
            }
          </header>
          <div data-slot="kanban-cards">
            @for (c of col.cards; track c.id) {
              <div data-slot="kanban-card" tabindex="0" role="button" [attr.data-id]="c.id" [attr.data-dragging]="state().dragging === c.id ? '' : undefined" [attr.data-lifted]="state().lifted === c.id ? '' : undefined" [attr.aria-pressed]="state().lifted === c.id ? 'true' : 'false'">
                @if (cardTemplate(); as template) {
                  <ng-container *ngTemplateOutlet="template; context: { $implicit: c }" />
                } @else {
                  @if (c.image) {
                    <img data-slot="kanban-card-image" alt draggable="false" decoding="async" [attr.src]="c.image ?? ''" />
                  }
                  <span data-slot="kanban-card-title">{{ c.title }}</span>
                  @if (c.tag || c.people) {
                    <span data-slot="kanban-card-foot">
                      @if (c.tag) {
                        <span data-slot="kanban-card-tag" [attr.data-hue]="c.hue === undefined ? undefined : ''" [style.--hue]="c.hue ?? 0">{{ c.tag ?? '' }}</span>
                      }
                      @if (c.people) {
                        <span data-slot="kanban-card-people">
                          @for (who of (c.people ?? []); track who.name) {
                            <img draggable="false" decoding="async" [attr.src]="who.src ?? ''" [attr.alt]="who.name" />
                          }
                        </span>
                      }
                    </span>
                  }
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
  /** The class on <us-kanban>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })
  readonly cardTemplate = contentChild<TemplateRef<{ $implicit: KanbanCard }>>('card')
  readonly headerTemplate = contentChild<TemplateRef<{ $implicit: KanbanColumn }>>('header')

  protected readonly controller = createKanban({
    columns: [] as KanbanColumn[],
    onMove: (event) => this.move.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColumns(this.columns()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="kanban"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'kanban', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
