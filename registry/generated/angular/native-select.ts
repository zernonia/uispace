// Generated from registry/native-select/native-select.spec.mjs: edit the spec, then run `pnpm generate`.
// The platform's own select, styled to match: best for forms and phones.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createNativeSelect, type SelectOption } from '@uispace/core/native-select'

@Component({
  selector: 'us-native-select',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="native-select" data-us [attr.class]="hostClass()">
      <select data-slot="native-select-field" [attr.aria-label]="state().placeholder ?? 'Choose'">
        @if (state().placeholder) {
          <option value disabled>{{ state().placeholder }}</option>
        }
        @for (option of state().options; track option.value) {
          <option [attr.value]="option.value" [disabled]="option.disabled">{{ option.label }}</option>
        }
      </select>
    </div>
  `,
})
export class NativeSelect {
  readonly options = input.required<SelectOption[]>()
  readonly value = input<string>()
  readonly placeholder = input<string>()
  readonly valueChange = output<{ value: string }>()
  /** The class on <us-native-select>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createNativeSelect({
    options: [] as SelectOption[],
    value: undefined,
    placeholder: undefined,
    onChange: (event) => this.valueChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.options()))
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setPlaceholder(this.placeholder()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="native-select"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'native-select', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
