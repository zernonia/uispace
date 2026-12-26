// Generated from registry/ratio-slider/ratio-slider.spec.mjs: edit the spec, then run `pnpm generate`.
// One bar split in two: drag the divider, press the bar or use the arrow keys to set the ratio; labels step off the bar when their side gets narrow.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createRatioSlider } from '@uispace/core/ratio-slider'

@Component({
  selector: 'us-ratio-slider',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="ratio-slider" data-us [attr.data-disabled]="state().disabled ? '' : undefined" [attr.data-compact-left]="state().compactLeft ? '' : undefined" [attr.data-compact-right]="state().compactRight ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="ratio-slider-bar">
        <div data-slot="ratio-slider-left">
          <span data-slot="ratio-slider-label">
            <b>{{ state().leftLabel }}</b>
            <small>{{ state().value }}%</small>
          </span>
        </div>
        <span data-slot="ratio-slider-handle" role="slider" aria-valuemin="0" aria-valuemax="100" [attr.tabindex]="state().disabled ? -1 : 0" [attr.aria-disabled]="state().disabled ? 'true' : undefined" [attr.aria-label]="state().label" [attr.aria-valuenow]="state().value" [attr.aria-valuetext]="state().valueText"></span>
        <div data-slot="ratio-slider-right">
          <span data-slot="ratio-slider-label">
            <b>{{ state().rightLabel }}</b>
            <small>{{ state().right }}%</small>
          </span>
        </div>
      </div>
    </div>
  `,
})
export class RatioSlider {
  readonly value = input<number>()
  readonly leftLabel = input<string>()
  readonly rightLabel = input<string>()
  readonly step = input<number>()
  readonly disabled = input<boolean>()
  readonly sound = input<boolean>()
  readonly change = output<{ value: number; left: number; right: number }>()
  /** The class on <us-ratio-slider>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createRatioSlider({
    value: undefined,
    leftLabel: undefined,
    rightLabel: undefined,
    step: undefined,
    disabled: undefined,
    sound: undefined,
    onChange: (event) => this.change.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setLeftLabel(this.leftLabel()))
    effect(() => this.controller.setRightLabel(this.rightLabel()))
    effect(() => this.controller.setStep(this.step()))
    effect(() => this.controller.setDisabled(this.disabled()))
    effect(() => this.controller.setSound(this.sound()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="ratio-slider"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'ratio-slider', controller: this.controller, agent: {'actions':{'to':'Set the ratio, 0 to 100.'}} })
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
