// Generated from registry/toggle-group/toggle-group.spec.mjs: edit the spec, then run `pnpm generate`.
// Options where one (or several) can be on; a pill springs to the chosen one. Arrow keys move between them.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createToggleGroup, type ToggleOption } from '@uiverse/core/toggle-group'

@Component({
  selector: 'uv-toggle-group',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div role="group" data-slot="toggle-group" data-uv [attr.data-multiple]="state().multiple ? '' : undefined">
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="toggle-group"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
