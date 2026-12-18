// Generated from registry/toggle-group/toggle-group.spec.mjs: edit the spec, then run `pnpm generate`.
// Options where one (or several) can be on; a pill springs to the chosen one. Arrow keys move between them.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createToggleGroup, type ToggleOption } from '@uispace/core/toggle-group'

@Component({
  selector: 'us-toggle-group',
  host: { style: 'display: contents' },
  template: `
    <div role="group" data-slot="toggle-group" data-us [attr.data-multiple]="state().multiple ? '' : undefined" [attr.class]="hostClass()">
      <span data-slot="toggle-group-pill" aria-hidden="true"></span>
      @for (item of state().items; track item.value) {
        <button type="button" data-slot="toggle-group-item" [attr.data-value]="item.value" [attr.aria-pressed]="item.on ? 'true' : 'false'" [attr.tabindex]="item.tabindex" [disabled]="item.disabled" (click)="controller.toggle(item.value)">{{ item.label }}</button>
      }
    </div>
  `,
})
export class ToggleGroup {
  readonly items = input.required<ToggleOption[]>()
  readonly value = input<string[]>()
  readonly multiple = input<boolean>()
  readonly valueChange = output<{ value: string[] }>()
  /** The class on <us-toggle-group>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createToggleGroup({
    items: [] as ToggleOption[],
    value: undefined,
    multiple: undefined,
    onValueChange: (event) => this.valueChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setMultiple(this.multiple()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="toggle-group"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'toggle-group', controller: this.controller, agent: {'actions':{'toggle':'Switch an option on or off: pass its value.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
