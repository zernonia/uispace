// Generated from registry/steps/steps.spec.mjs: edit the spec, then run `pnpm generate`.
// Numbered steps; the line fills toward the current one and finished steps pop a check.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createSteps, type Step } from '@uiverse/core/steps'

@Component({
  selector: 'uv-steps',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <ol data-slot="steps">
      <span data-slot="steps-line" aria-hidden="true"></span>
      @for (step of state().steps; track step.id) {
        <li data-slot="steps-item" [attr.data-status]="step.status" [attr.aria-current]="step.status === 'current' ? 'step' : undefined">
          <span data-slot="steps-dot">{{ step.number }}</span>
          <span data-slot="steps-label">{{ step.label }}</span>
        </li>
      }
    </ol>
  `,
})
export class Steps {
  readonly items = input.required<Step[]>()
  readonly current = input<number>()

  protected readonly controller = createSteps({
    items: [] as Step[],
    current: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setCurrent(this.current()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="steps"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
