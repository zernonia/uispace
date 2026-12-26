// Generated from registry/wheel-picker/wheel-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// Values on a drum, like a phone’s time picker: flick a column and it lands where the throw carries it. For times, dates, sizes or anything in columns.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createWheelPicker, type WheelColumn } from '@uispace/core/wheel-picker'

@Component({
  selector: 'us-wheel-picker',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="wheel-picker" role="group" data-us [attr.aria-label]="state().label" [attr.class]="hostClass()">
      @for (c of state().columns; track c.id) {
        <div data-slot="wheel-picker-column" role="spinbutton" tabindex="0" aria-valuemin="0" [attr.data-id]="c.id" [attr.aria-label]="c.label" [attr.aria-valuenow]="c.index" [attr.aria-valuemax]="c.last" [attr.aria-valuetext]="c.text">
          <div data-slot="wheel-picker-drum" aria-hidden="true">
            @for (o of c.options; track o.id) {
              <span data-slot="wheel-picker-option" [attr.data-active]="o.on ? '' : undefined" [style.--i]="o.i">{{ o.label }}</span>
            }
          </div>
        </div>
      }
    </div>
  `,
})
export class WheelPicker {
  readonly columns = input.required<WheelColumn[]>()
  readonly value = input<string[]>()
  readonly label = input<string>()
  readonly valueChange = output<{ value: string[] }>()
  /** The class on <us-wheel-picker>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createWheelPicker({
    columns: [] as WheelColumn[],
    value: undefined,
    label: undefined,
    onValueChange: (event) => this.valueChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColumns(this.columns()))
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="wheel-picker"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'wheel-picker', controller: this.controller, agent: {'actions':{'pick':'Turn a column to a value: pass the column id and the value.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
