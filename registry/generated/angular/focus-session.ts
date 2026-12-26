// Generated from registry/focus-session/focus-session.spec.mjs: edit the spec, then run `pnpm generate`.
// A focus session: a timer beside today’s tasks; finished sessions are counted and ticked tasks fill the ring.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createFocusSession, type Todo } from '@uispace/core/blocks/focus-session'
import { Timer } from './timer'
import { ProgressRing } from './progress-ring'
import { TodoCheck } from './todo-check'

@Component({
  selector: 'us-focus-session',
  imports: [Timer, ProgressRing, TodoCheck],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="focus-session" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="focus-session-grid">
        <article data-slot="block-panel" data-panel="timer">
          <header data-slot="block-panel-head"><h3>Focus</h3></header>
          <us-timer [duration]="state().duration" (complete)="controller.complete()"></us-timer>
          <div data-slot="focus-session-dots" aria-hidden="true">
            @for (d of state().dots; track d.id) {
              <i [attr.data-on]="d.on ? '' : undefined"></i>
            }
          </div>
          <p data-slot="block-note" aria-live="polite">{{ state().sessionText }}</p>
        </article>
        <article data-slot="block-panel" data-panel="tasks">
          <header data-slot="block-panel-head"><h3>Today</h3></header>
          <div data-slot="focus-session-progress">
            <us-progress-ring [value]="state().percent"></us-progress-ring>
            <b>{{ state().doneText }}</b>
          </div>
          <us-todo-check [items]="state().tasks" (toggle)="controller.toggle($event.item.id, $event.done)"></us-todo-check>
        </article>
      </div>
    </section>
  `,
})
export class FocusSession {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly tasks = input.required<Todo[]>()
  readonly minutes = input<number>()
  readonly session = output<{ sessions: number }>()
  /** The class on <us-focus-session>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFocusSession({
    heading: undefined,
    subheading: undefined,
    tasks: [] as Todo[],
    minutes: undefined,
    onSession: (event) => this.session.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setTasks(this.tasks()))
    effect(() => this.controller.setMinutes(this.minutes()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="focus-session"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'focus-session', controller: this.controller, agent: {'actions':{'complete':'Count one finished focus session.','toggle':'Tick or untick a task: pass its id and true or false.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
