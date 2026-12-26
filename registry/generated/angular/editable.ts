// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// Text that becomes a field when clicked: Enter or leaving saves, Escape cancels.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createEditable } from '@uispace/core/editable'

@Component({
  selector: 'us-editable',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="editable" data-us [attr.data-editing]="state().editing ? '' : undefined" [attr.class]="hostClass()">
      @if (state().editing) {
        <input data-slot="editable-input" [attr.aria-label]="state().placeholder" />
      } @else {
        <button type="button" data-slot="editable-preview" [attr.data-placeholder]="state().value ? undefined : ''" (click)="controller.edit()">
          {{ state().value || state().placeholder }}
          <span data-slot="editable-icon" aria-hidden="true"></span>
        </button>
      }
    </div>
  `,
})
export class Editable {
  readonly value = input.required<string>()
  readonly placeholder = input<string>()
  readonly valueChange = output<{ value: string }>()
  /** The class on <us-editable>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createEditable({
    value: undefined as unknown as string,
    placeholder: undefined,
    onValueChange: (event) => this.valueChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setPlaceholder(this.placeholder()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="editable"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'editable', controller: this.controller, agent: {'actions':{'edit':'Turn the text into a field.','submit':'Save what is in the field.','cancel':'Put the text back as it was.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
