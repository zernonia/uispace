// Generated from registry/number-scrubber/number-scrubber.spec.mjs: edit the spec, then run `pnpm generate`.
// A number you change by dragging, as design tools do, or by typing it, sums and all. Add the ruler and it is a dial to flick, with whatever you put inside following along.
// Content: children of <us-number-scrubber>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createNumberScrubber } from '@uispace/core/number-scrubber'

@Component({
  selector: 'us-number-scrubber',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="number-scrubber" data-us [attr.data-disabled]="state().disabled ? '' : undefined" [attr.data-ruler]="state().ruler ? '' : undefined" [attr.class]="hostClass()">
      <ng-content>

      </ng-content>
      @if (state().ruler) {
        <div data-slot="number-scrubber-ruler" aria-hidden="true">
          <i data-slot="number-scrubber-marks"></i>
          <i data-slot="number-scrubber-needle"></i>
        </div>
      }
      <label data-slot="number-scrubber-field">
        <span data-slot="number-scrubber-label">{{ state().label }}</span>
        <input data-slot="number-scrubber-input" type="text" inputmode="decimal" autocomplete="off" role="spinbutton" [attr.aria-valuenow]="state().value" [attr.aria-valuemin]="state().min" [attr.aria-valuemax]="state().max" [attr.aria-valuetext]="state().said" [disabled]="state().disabled" />
      </label>
    </div>
  `,
})
export class NumberScrubber {
  readonly value = input<number>()
  readonly min = input<number>()
  readonly max = input<number>()
  readonly step = input<number>()
  readonly label = input<string>()
  readonly unit = input<string>()
  readonly ruler = input<boolean>()
  readonly disabled = input<boolean>()
  readonly valueChange = output<{ value: number }>()
  readonly commit = output<{ value: number }>()
  /** The class on <us-number-scrubber>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createNumberScrubber({
    value: undefined,
    min: undefined,
    max: undefined,
    step: undefined,
    label: undefined,
    unit: undefined,
    ruler: undefined,
    disabled: undefined,
    onValueChange: (event) => this.valueChange.emit(event),
    onCommit: (event) => this.commit.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setMin(this.min()))
    effect(() => this.controller.setMax(this.max()))
    effect(() => this.controller.setStep(this.step()))
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setUnit(this.unit()))
    effect(() => this.controller.setRuler(this.ruler()))
    effect(() => this.controller.setDisabled(this.disabled()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="number-scrubber"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'number-scrubber', controller: this.controller, agent: {'actions':{'set':'Set the number.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
