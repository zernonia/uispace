// Generated from registry/onboarding-checklist/onboarding-checklist.spec.mjs: edit the spec, then run `pnpm generate`.
// An onboarding checklist: a ring fills as steps are done, the open step shows its detail and action, and finishing everything swaps in a well-done note.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createOnboardingChecklist, type OnboardingTask } from '@uispace/core/onboarding-checklist'

@Component({
  selector: 'us-onboarding-checklist',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="onboarding-checklist" data-us [attr.data-finished]="state().finished ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="onboarding-checklist-head">
        <span data-slot="onboarding-checklist-ring" aria-hidden="true" [style.--pct]="state().pct"></span>
        <div>
          <h3>{{ state().heading }}</h3>
          <small>{{ state().count }} done</small>
        </div>
      </header>
      @if (state().finished) {
        <div data-slot="onboarding-checklist-done">
          <b>You’re all set</b>
          <p>Everything is in place. Time to build something.</p>
          <button type="button" data-slot="button" data-variant="ghost" (click)="controller.reset()">Start over</button>
        </div>
      } @else {
        <ol data-slot="onboarding-checklist-tasks">
          @for (t of state().tasks; track t.id) {
            <li data-slot="onboarding-checklist-task" [attr.data-done]="t.done ? '' : undefined" [attr.data-open]="t.open ? '' : undefined" [style.--i]="t.i">
              <button type="button" data-slot="onboarding-checklist-title" [attr.aria-expanded]="t.open ? 'true' : 'false'" [disabled]="t.done" (click)="controller.choose(t.id)">
                <span data-slot="onboarding-checklist-check" aria-hidden="true"></span>
                {{ t.title }}
              </button>
              @if (t.open) {
                <div data-slot="onboarding-checklist-detail">
                  <p>{{ t.text }}</p>
                  <button type="button" data-slot="button" data-variant="solid" data-size="sm" (click)="controller.complete(t.id)">{{ t.action }}</button>
                </div>
              }
            </li>
          }
        </ol>
      }
    </section>
  `,
})
export class OnboardingChecklist {
  readonly tasks = input.required<OnboardingTask[]>()
  readonly heading = input<string>()
  readonly complete = output<{ id: string }>()
  /** The class on <us-onboarding-checklist>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createOnboardingChecklist({
    tasks: [] as OnboardingTask[],
    heading: undefined,
    onComplete: (event) => this.complete.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTasks(this.tasks()))
    effect(() => this.controller.setHeading(this.heading()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="onboarding-checklist"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'onboarding-checklist', controller: this.controller, agent: {'actions':{'choose':'Open a step by its id, to show its detail.','complete':'Mark a step done by its id.','reset':'Mark every step not done.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
