// Generated from registry/pill-tabs/pill-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
// Tabs with a raised pill that springs to the chosen one, and a faint pill that follows the pointer.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createPillTabs, type PillTab } from '@uispace/core/pill-tabs'

import { Tabs, TabsList, TabsTab } from '@ui-sdk/angular/tabs'

@Component({
  selector: 'us-pill-tabs',
  imports: [Tabs, TabsList, TabsTab],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="pill-tabs" data-us [attr.class]="hostClass()">
      <span data-slot="pill-tabs-hover" aria-hidden="true"></span>
      <span data-slot="pill-tabs-pill" aria-hidden="true"></span>
      <div uiTabs [value]="state().value" data-part="pill-tabs-root" (valueChange)="controller.select($any($event))">
        <div uiTabsList data-part="pill-tabs-list">
          @for (item of state().items; track item.id) {
            <button uiTabsTab [value]="item.id" data-part="pill-tabs-tab" [attr.data-id]="item.id">{{ item.label }}</button>
          }
        </div>
      </div>
    </div>
  `,
})
export class PillTabs {
  readonly items = input.required<PillTab[]>()
  readonly value = input<string>()
  readonly change = output<{ item: PillTab }>()
  /** The class on <us-pill-tabs>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
