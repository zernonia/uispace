// Generated from registry/pill-tabs/pill-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
// Tabs with a raised pill that springs to the chosen one, and a faint pill that follows the pointer.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createPillTabs, type PillTab } from '@uispace/core/pill-tabs'

@Component({
  selector: 'us-pill-tabs',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="pill-tabs" role="tablist">
      <span data-slot="pill-tabs-hover" aria-hidden="true"></span>
      <span data-slot="pill-tabs-pill" aria-hidden="true"></span>
      @for (item of state().items; track item.id) {
        <button type="button" role="tab" data-slot="pill-tabs-tab" [attr.data-id]="item.id" [attr.aria-selected]="state().value === item.id ? 'true' : 'false'" (click)="controller.select(item.id)">{{ item.label }}</button>
      }
    </div>
  `,
})
export class PillTabs {
  readonly items = input.required<PillTab[]>()
  readonly value = input<string>()
  readonly change = output<{ item: PillTab }>()

  protected readonly controller = createPillTabs({
    items: [] as PillTab[],
    value: undefined,
    onChange: (event) => this.change.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setValue(this.value()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="pill-tabs"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'pill-tabs', controller: this.controller, agent: {'actions':{'select':'Switch to a tab: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
