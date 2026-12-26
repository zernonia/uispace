// Generated from registry/coverflow/coverflow.spec.mjs: edit the spec, then run `pnpm generate`.
// Covers in 3D: drag or flick to browse and it lands on the cover the throw carries it to; click one or use the arrow keys.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createCoverflow, type CoverflowItem } from '@uispace/core/coverflow'

@Component({
  selector: 'us-coverflow',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="coverflow" tabindex="0" role="group" aria-roledescription="carousel" data-us [attr.class]="hostClass()">
      <div data-slot="coverflow-stage">
        @for (item of state().items; track item.id) {
          <div data-slot="coverflow-item" role="group" aria-roledescription="slide" [attr.data-id]="item.id" [attr.aria-label]="item.title" [style.--coverflow-color]="item.color">
            @if (item.image) {
              <img data-slot="coverflow-image" alt draggable="false" decoding="async" [attr.src]="item.image" />
            }
            <span data-slot="coverflow-title">{{ item.title }}</span>
          </div>
        }
      </div>
      <p data-slot="coverflow-caption" aria-live="polite">{{ state().current.title }}</p>
    </div>
  `,
})
export class Coverflow {
  readonly items = input.required<CoverflowItem[]>()
  readonly change = output<{ item: CoverflowItem; index: number }>()
  /** The class on <us-coverflow>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCoverflow({
    items: [] as CoverflowItem[],
    onChange: (event) => this.change.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="coverflow"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'coverflow', controller: this.controller, agent: {'actions':{'go':'Bring a cover to the front by its index.'}} })
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
