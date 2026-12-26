// Generated from registry/dock/dock.spec.mjs: edit the spec, then run `pnpm generate`.
// A macOS-style dock: icons swell as the pointer passes and push their neighbours aside; a click bounces.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createDock, type DockItem } from '@uispace/core/dock'

@Component({
  selector: 'us-dock',
  host: { style: 'display: contents' },
  template: `
    <nav data-slot="dock" data-us [attr.class]="hostClass()">
      @for (item of state().items; track item.id) {
        <button type="button" data-slot="dock-item" [attr.data-id]="item.id" [attr.aria-label]="item.label" (click)="controller.select(item.id)" [style.--dock-color]="item.color">
          <span data-slot="dock-icon" aria-hidden="true">{{ item.icon }}</span>
          <span data-slot="dock-label" aria-hidden="true">{{ item.label }}</span>
        </button>
      }
    </nav>
  `,
})
export class Dock {
  readonly items = input.required<DockItem[]>()
  readonly select = output<{ item: DockItem }>()
  /** The class on <us-dock>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDock({
    items: [] as DockItem[],
    onSelect: (event) => this.select.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="dock"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'dock', controller: this.controller, agent: {'actions':{'select':'Choose a dock item: pass its id.'}} })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
