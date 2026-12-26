// Generated from registry/input-group/input-group.spec.mjs: edit the spec, then run `pnpm generate`.
// A text field with addons inside its border: an icon, a prefix like https://, a unit or a button.
// Slot "prefix": an element with slot="prefix"
// Slot "suffix": an element with slot="suffix"
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createInputGroup } from '@uispace/core/input-group'

@Component({
  selector: 'us-input-group',
  host: { style: 'display: contents' },
  template: `
    <label data-slot="input-group" data-us [attr.class]="hostClass()">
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
  /** The class on <us-input-group>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="input-group"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'input-group', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
