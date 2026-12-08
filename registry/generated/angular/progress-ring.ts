// Generated from registry/progress-ring/progress-ring.spec.mjs: edit the spec, then run `pnpm generate`.
// A circular meter whose arc springs to the value while the number counts along.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createProgressRing } from '@uiverse/core/progress-ring'

@Component({
  selector: 'uv-progress-ring',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="progress-ring" role="progressbar" aria-label="Progress" aria-valuemin="0" [attr.aria-valuemax]="state().max" [attr.aria-valuenow]="state().value">
      <span data-slot="progress-ring-value">{{ state().label }}</span>
    </div>
  `,
})
export class ProgressRing {
  readonly value = input.required<number>()
  readonly max = input<number>()

  protected readonly controller = createProgressRing({
    value: undefined as unknown as number,
    max: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setMax(this.max()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="progress-ring"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
