// Generated from registry/onboarding-setup/onboarding-setup.spec.mjs: edit the spec, then run `pnpm generate`.
// Onboarding: a ring of how far setup has got and what comes next, beside the checklist.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createOnboardingSetup, type OnboardingTask } from '@uispace/core/blocks/onboarding-setup'
import { ProgressRing } from './progress-ring'
import { OnboardingChecklist } from './onboarding-checklist'

@Component({
  selector: 'us-onboarding-setup',
  imports: [ProgressRing, OnboardingChecklist],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="onboarding-setup" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="onboarding-setup-grid" [attr.data-complete]="state().complete ? '' : undefined">
        <div data-slot="onboarding-setup-progress">
          <us-progress-ring [value]="state().percent"></us-progress-ring>
          <b aria-live="polite">{{ state().progressText }}</b>
          <small>{{ state().nextText }}</small>
        </div>
        <us-onboarding-checklist [tasks]="state().tasks" [heading]="state().listHeading" (complete)="controller.complete($event.id)"></us-onboarding-checklist>
      </div>
    </section>
  `,
})
export class OnboardingSetup {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly tasks = input.required<OnboardingTask[]>()
  readonly listHeading = input<string>()
  readonly complete = output<{ id: string; done: number; total: number }>()
  /** The class on <us-onboarding-setup>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createOnboardingSetup({
    heading: undefined,
    subheading: undefined,
    tasks: [] as OnboardingTask[],
    listHeading: undefined,
    onComplete: (event) => this.complete.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setTasks(this.tasks()))
    effect(() => this.controller.setListHeading(this.listHeading()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="onboarding-setup"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'onboarding-setup', controller: this.controller, agent: {'actions':{'complete':'Mark a setup step done: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
