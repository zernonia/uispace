// Generated from registry/sortable-list/sortable-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Drag a row by its handle; the others slide aside, and everything springs into its new place. Alt+Arrow moves a row too.

import { afterNextRender, ChangeDetectorRef, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSortableList, type SortableItem } from '@uispace/core/sortable-list'

@Component({
  selector: 'us-sortable-list',
  host: { style: 'display: contents' },
  template: `
    <ul data-slot="sortable-list" data-us [attr.class]="hostClass()">
      @for (item of state().items; track item.id) {
        <li data-slot="sortable-item" [attr.data-id]="item.id">
          <button type="button" data-slot="sortable-handle" [attr.aria-label]="'Move ' + item.label + ' (Alt+Arrow keys)'"></button>
          @if (item.image) {
            <img data-slot="sortable-image" alt draggable="false" decoding="async" [attr.src]="item.image ?? ''" />
          }
          <span data-slot="sortable-label">{{ item.label }}</span>
          @if (item.meta) {
            <span data-slot="sortable-meta">{{ item.meta ?? '' }}</span>
          }
        </li>
      }
    </ul>
  `,
})
export class SortableList {
  readonly items = input.required<SortableItem[]>()
  readonly reorder = output<{ items: SortableItem[]; item: SortableItem; from: number; to: number }>()
  /** The class on <us-sortable-list>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSortableList({
    items: [] as SortableItem[],
    onReorder: (event) => this.reorder.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    const changes = inject(ChangeDetectorRef)
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="sortable-list"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'sortable-list', controller: this.controller })
      this.controller.mount(el, () => changes.detectChanges())
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
