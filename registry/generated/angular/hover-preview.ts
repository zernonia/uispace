// Generated from registry/hover-preview/hover-preview.spec.mjs: edit the spec, then run `pnpm generate`.
// A list whose rows show a preview card that trails the pointer and leans with its speed.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createHoverPreview, type PreviewItem } from '@uispace/core/hover-preview'

@Component({
  selector: 'us-hover-preview',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="hover-preview" data-us [attr.class]="hostClass()">
      <ul data-slot="hover-preview-list">
        @for (item of state().items; track item.id) {
          <li data-slot="hover-preview-item" [attr.data-id]="item.id" [attr.data-active]="state().active?.id === item.id ? '' : undefined">
            <span data-slot="hover-preview-title">{{ item.title }}</span>
            @if (item.meta) {
              <span data-slot="hover-preview-meta">{{ item.meta }}</span>
            }
          </li>
        }
      </ul>
      <div data-slot="hover-preview-card" aria-hidden="true" [attr.data-open]="state().open ? '' : undefined" [style.--preview-color]="state().current.color">
        @if (state().current.image) {
          <img data-slot="hover-preview-image" alt draggable="false" decoding="async" [attr.src]="state().current.image" />
        }
        <span data-slot="hover-preview-label">{{ state().current.title }}</span>
      </div>
    </div>
  `,
})
export class HoverPreview {
  readonly items = input.required<PreviewItem[]>()

  /** The class on <us-hover-preview>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHoverPreview({
    items: [] as PreviewItem[],
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="hover-preview"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'hover-preview', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
