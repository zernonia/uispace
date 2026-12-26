// Generated from registry/progress-ring/progress-ring.spec.mjs: edit the spec, then run `pnpm generate`.
// A circular meter whose arc springs to the value while the number counts along.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createProgressRing } from '@uispace/core/progress-ring'

@Component({
  selector: 'us-progress-ring',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="progress-ring" role="progressbar" aria-label="Progress" aria-valuemin="0" data-us [attr.aria-valuemax]="state().max" [attr.aria-valuenow]="state().value" [attr.class]="hostClass()">
      <span data-slot="progress-ring-value">{{ state().label }}</span>
    </div>
  `,
})
export class ProgressRing {
  readonly value = input.required<number>()
  readonly max = input<number>()

  /** The class on <us-progress-ring>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="progress-ring"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'progress-ring', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
