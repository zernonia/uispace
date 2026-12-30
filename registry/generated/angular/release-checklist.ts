// Generated from registry/release-checklist/release-checklist.spec.mjs: edit the spec, then run `pnpm generate`.
// A release checklist: tick the steps, and Release opens up once every one is done.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createReleaseChecklist, type Todo } from '@uispace/core/blocks/release-checklist'
import { ProgressRing } from './progress-ring'
import { RelativeTime } from './relative-time'
import { TodoCheck } from './todo-check'

@Component({
  selector: 'us-release-checklist',
  imports: [ProgressRing, RelativeTime, TodoCheck],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="release-checklist" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="release-checklist-card" [attr.data-released]="state().released ? '' : undefined">
        <header>
          <us-progress-ring [value]="state().percent"></us-progress-ring>
          <div>
            <b>{{ state().version }}</b>
            <small>{{ state().doneText }}</small>
          </div>
          <small data-slot="release-checklist-last">
            {{ state().lastLabel }}

            <us-relative-time [date]="state().last"></us-relative-time>
          </small>
        </header>
        <us-todo-check [items]="state().items" (toggle)="controller.toggle($event.item.id, $event.done)"></us-todo-check>
        <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Release." [disabled]="!state().ready" (click)="controller.release()">{{ state().buttonLabel }}</button>
      </div>
    </section>
  `,
})
export class ReleaseChecklist {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly version = input.required<string>()
  readonly items = input.required<Todo[]>()
  readonly last = input<string>()
  readonly release = output<{ version: string }>()
  /** The class on <us-release-checklist>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createReleaseChecklist({
    heading: undefined,
    subheading: undefined,
    version: undefined as unknown as string,
    items: [] as Todo[],
    last: undefined,
    onRelease: (event) => this.release.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setVersion(this.version()))
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setLast(this.last()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="release-checklist"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'release-checklist', controller: this.controller, agent: {'actions':{'toggle':'Tick or untick a step: pass its id and true or false.','release':'Release. Every step must be ticked first.'},'confirm':{'release':'Release.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
