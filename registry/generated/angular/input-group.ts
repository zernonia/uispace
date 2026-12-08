// Generated from registry/input-group/input-group.spec.mjs: edit the spec, then run `pnpm generate`.
// A text field with addons inside its border: an icon, a prefix like https://, a unit or a button.
// Slot "prefix": an element with slot="prefix"
// Slot "suffix": an element with slot="suffix"
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createInputGroup } from '@uiverse/core/input-group'

@Component({
  selector: 'uv-input-group',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <label data-slot="input-group">
      <span data-slot="input-group-addon" data-side="start">
        <ng-content select="[slot=prefix]">

        </ng-content>
      </span>
      <input data-slot="input" [attr.type]="state().type" [attr.placeholder]="state().placeholder" />
      <span data-slot="input-group-addon" data-side="end">
        <ng-content select="[slot=suffix]">

        </ng-content>
      </span>
    </label>
  `,
})
export class InputGroup {
  readonly value = input<string>()
  readonly placeholder = input<string>()
  readonly type = input<string>()
  readonly valueChange = output<{ value: string }>()

  protected readonly controller = createInputGroup({
    value: undefined,
    placeholder: undefined,
    type: undefined,
    onValueChange: (event) => this.valueChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setPlaceholder(this.placeholder()))
    effect(() => this.controller.setType(this.type()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="input-group"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
