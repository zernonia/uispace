// Generated from registry/lightbox/lightbox.spec.mjs: edit the spec, then run `pnpm generate`.
// A grid of photos; one opens by growing out of its tile, and drags away to shrink back into it.

import { afterNextRender, ChangeDetectorRef, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createLightbox, type LightboxItem } from '@uispace/core/lightbox'

@Component({
  selector: 'us-lightbox',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="lightbox" data-us [attr.class]="hostClass()">
      <div data-slot="lightbox-grid">
        @for (item of state().items; track item.id) {
          <div data-slot="lightbox-cell" [attr.data-id]="item.id">
            @if (!state().isOpen || state().current.id !== item.id) {
              <button type="button" data-slot="lightbox-tile" [attr.aria-label]="item.title" (click)="controller.open(item.id)" [style.--lightbox-color]="item.color">
                @if (item.src) {
                  <img alt draggable="false" [attr.src]="item.src" />
                }
              </button>
            }
          </div>
        }
      </div>
      @if (state().isOpen) {
        <div data-slot="lightbox-overlay" role="dialog" aria-modal="true" [attr.aria-label]="state().current.title">
          <div data-slot="lightbox-backdrop" aria-hidden="true" (click)="controller.close()"></div>
          <figure data-slot="lightbox-photo" [style.--lightbox-color]="state().current.color">
            @if (state().current.src) {
              <img draggable="false" [attr.src]="state().current.src" [attr.alt]="state().current.title" />
            }
            <figcaption data-slot="lightbox-caption">{{ state().current.title }}</figcaption>
          </figure>
          <button type="button" data-slot="lightbox-close" aria-label="Close" (click)="controller.close()">×</button>
        </div>
      }
    </div>
  `,
})
export class Lightbox {
  readonly items = input.required<LightboxItem[]>()
  readonly openChange = output<{ item: LightboxItem; open: boolean }>()
  /** The class on <us-lightbox>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createLightbox({
    items: [] as LightboxItem[],
    onOpenChange: (event) => this.openChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    const changes = inject(ChangeDetectorRef)
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="lightbox"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'lightbox', controller: this.controller, agent: {'actions':{'open':'Open one item large: pass its id.','close':'Close the lightbox.'}} })
      this.controller.mount(el, () => changes.detectChanges())
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
