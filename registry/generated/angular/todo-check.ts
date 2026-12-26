// Generated from registry/todo-check/todo-check.spec.mjs: edit the spec, then run `pnpm generate`.
// A checklist: ticks draw themselves and a line sweeps through finished items.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createTodoCheck, type Todo } from '@uispace/core/todo-check'

@Component({
  selector: 'us-todo-check',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="todo-check" data-us [attr.class]="hostClass()">
      <ul data-slot="todo-check-list">
        @for (item of state().items; track item.id) {
          <li data-slot="todo-check-item" [attr.data-done]="item.done ? '' : undefined">
            <button type="button" role="checkbox" data-slot="todo-check-box" [attr.aria-checked]="item.done ? 'true' : 'false'" [attr.aria-label]="item.label" (click)="controller.toggle(item.id)"></button>
            <span data-slot="todo-check-label">{{ item.label }}</span>
          </li>
        }
      </ul>
      <p data-slot="todo-check-summary" aria-live="polite">{{ state().summary }}</p>
    </div>
  `,
})
export class TodoCheck {
  readonly items = input.required<Todo[]>()
  readonly toggle = output<{ item: Todo; done: boolean }>()
  /** The class on <us-todo-check>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createTodoCheck({
    items: [] as Todo[],
    onToggle: (event) => this.toggle.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="todo-check"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'todo-check', controller: this.controller, agent: {'actions':{'toggle':'Tick or untick an item: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
