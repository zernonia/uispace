// Generated from registry/angle-slider/angle-slider.spec.mjs: edit the spec, then run `pnpm generate`.
// A dial you turn by dragging around it (or with the arrow keys) to pick an angle; the arc fills as it turns.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createAngleSlider } from '@uispace/core/angle-slider'

@Component({
  selector: 'us-angle-slider',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="angle-slider" data-us [attr.data-dragging]="state().dragging ? '' : undefined" [attr.class]="hostClass()" [style.--angle]="state().value + 'deg'">
      <div data-slot="angle-slider-dial">
        <span data-slot="angle-slider-arc" aria-hidden="true"></span>
        <span data-slot="angle-slider-hand">
          <span role="slider" tabindex="0" data-slot="angle-slider-thumb" aria-label="Angle" aria-valuemin="0" aria-valuemax="359" [attr.aria-valuenow]="state().value" [attr.aria-valuetext]="state().value + ' degrees'"></span>
        </span>
        <span data-slot="angle-slider-value">{{ state().value }}°</span>
      </div>
    </div>
  `,
})
export class AngleSlider {
  readonly value = input<number>()
  readonly step = input<number>()
  readonly valueChange = output<{ value: number }>()
  /** The class on <us-angle-slider>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createAngleSlider({
    value: undefined,
    step: undefined,
    onValueChange: (event) => this.valueChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setStep(this.step()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="angle-slider"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'angle-slider', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
