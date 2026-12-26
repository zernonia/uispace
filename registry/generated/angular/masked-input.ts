// Generated from registry/masked-input/masked-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A field that shapes what you type: card numbers, dates, licence keys and money, with the caret always where you left it.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createMaskedInput, type MaskPreset } from '@uispace/core/masked-input'

@Component({
  selector: 'us-masked-input',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="masked-input" data-us [attr.data-complete]="state().complete ? '' : undefined" [attr.class]="hostClass()">
      @if (state().before) {
        <span data-slot="masked-input-unit" aria-hidden="true">{{ state().before }}</span>
      }
      <div data-slot="masked-input-box">
        <span data-slot="masked-input-ghost" aria-hidden="true"><i>{{ state().value }}</i>{{ state().rest }}</span>
        <input data-slot="masked-input-field" type="text" [attr.inputmode]="state().mode" [attr.autocomplete]="state().auto" [attr.placeholder]="state().hint" [attr.aria-label]="state().label" />
      </div>
      @if (state().after) {
        <span data-slot="masked-input-unit" aria-hidden="true">{{ state().after }}</span>
      }
      <span data-slot="masked-input-done" aria-hidden="true"></span>
    </div>
  `,
})
export class MaskedInput {
  readonly value = input<string>()
  readonly mask = input<string>()
  readonly preset = input<MaskPreset>()
  readonly currency = input<string>()
  readonly locale = input<string>()
  readonly placeholder = input<string>()
  readonly label = input<string>()
  readonly valueChange = output<{ value: string; raw: string; complete: boolean }>()
  /** The class on <us-masked-input>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createMaskedInput({
    value: undefined,
    mask: undefined,
    preset: undefined,
    currency: undefined,
    locale: undefined,
    placeholder: undefined,
    label: undefined,
    onValueChange: (event) => this.valueChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setMask(this.mask()))
    effect(() => this.controller.setPreset(this.preset()))
    effect(() => this.controller.setCurrency(this.currency()))
    effect(() => this.controller.setLocale(this.locale()))
    effect(() => this.controller.setPlaceholder(this.placeholder()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="masked-input"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'masked-input', controller: this.controller, agent: {'actions':[]} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
