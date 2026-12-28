// Generated from registry/image-zoom/image-zoom.spec.mjs: edit the spec, then run `pnpm generate`.
// Hover an image and a lens magnifies what is under the pointer; scroll to change the zoom, click to put it away. Hold on touch.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createImageZoom } from '@uispace/core/image-zoom'

@Component({
  selector: 'us-image-zoom',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="image-zoom" data-us [attr.data-active]="state().active ? '' : undefined" [attr.class]="hostClass()">
      <img data-slot="image-zoom-image" draggable="false" [attr.src]="state().src" [attr.alt]="state().alt" />
      @if (state().active) {
        <div data-slot="image-zoom-lens" aria-hidden="true">
          <span data-slot="image-zoom-level">{{ state().zoom }}×</span>
        </div>
      }
    </div>
  `,
})
export class ImageZoom {
  readonly src = input.required<string>()
  readonly alt = input<string>()
  readonly zoom = input<number>()

  /** The class on <us-image-zoom>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createImageZoom({
    src: undefined as unknown as string,
    alt: undefined,
    zoom: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setSrc(this.src()))
    effect(() => this.controller.setAlt(this.alt()))
    effect(() => this.controller.setZoom(this.zoom()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="image-zoom"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'image-zoom', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
