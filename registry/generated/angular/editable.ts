// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// Text that becomes a field when clicked: Enter or leaving saves, Escape cancels.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createEditable } from '@uiverse/core/editable'

@Component({
  selector: 'uv-editable',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="editable" [attr.data-editing]="state().editing ? '' : undefined">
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="editable"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
