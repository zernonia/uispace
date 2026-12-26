// Generated from registry/kanban-board/kanban-board.spec.mjs: edit the spec, then run `pnpm generate`.
// A project board: the people on it, a count per column and how much is done, and the kanban itself.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createKanbanBoard, type KanbanColumn, type Avatar } from '@uispace/core/blocks/kanban-board'
import { AvatarStack } from './avatar-stack'
import { Kanban } from './kanban'

@Component({
  selector: 'us-kanban-board',
  imports: [AvatarStack, Kanban],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="kanban-board" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="kanban-board-bar">
        <us-avatar-stack [items]="state().people" [max]="4"></us-avatar-stack>
        <ul>
          @for (c of state().summary; track c.id) {
            <li>{{ c.title }}<b>{{ c.count }}</b></li>
          }
        </ul>
        <div data-slot="kanban-board-done">
          <span data-slot="block-meter" aria-hidden="true" [style.--used]="state().done"><i></i></span>
          <small>{{ state().doneText }}</small>
        </div>
      </div>
      <us-kanban [columns]="state().columns" (move)="controller.move($event.card.title, $event.from, $event.to)"></us-kanban>
      <p data-slot="block-note" aria-live="polite">{{ state().last }}</p>
    </section>
  `,
})
export class KanbanBoard {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly columns = input.required<KanbanColumn[]>()
  readonly people = input<Avatar[]>()
  readonly move = output<{ card: string; from: string; to: string }>()
  /** The class on <us-kanban-board>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createKanbanBoard({
    heading: undefined,
    subheading: undefined,
    columns: [] as KanbanColumn[],
    people: undefined,
    onMove: (event) => this.move.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setColumns(this.columns()))
    effect(() => this.controller.setPeople(this.people()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="kanban-board"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'kanban-board', controller: this.controller, agent: {'actions':{'move':'Move a card: pass the card id, the column it is in and the column it goes to.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
