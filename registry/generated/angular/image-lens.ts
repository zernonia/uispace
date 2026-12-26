// Generated from registry/image-lens/image-lens.spec.mjs: edit the spec, then run `pnpm generate`.
// A magnifying glass for pictures: it trails your pointer, and the mouse wheel makes it stronger. For products, maps and artwork.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createImageLens } from '@uispace/core/image-lens'

@Component({
  selector: 'us-image-lens',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="image-lens" tabindex="0" role="group" data-us [attr.aria-label]="state().hint" [attr.data-on]="state().on ? '' : undefined" [attr.class]="hostClass()">
      <img data-slot="image-lens-picture" draggable="false" decoding="async" [attr.src]="state().src" [attr.alt]="state().alt" />
      <span data-slot="image-lens-clip" aria-hidden="true">
        <span data-slot="image-lens-glass">
          <img alt draggable="false" decoding="async" [attr.src]="state().large" />
        </span>
      </span>
      <output data-slot="image-lens-zoom" aria-hidden="true">{{ state().zoom }}×</output>
    </div>
  `,
})
export class ImageLens {
  readonly src = input.required<string>()
  readonly alt = input.required<string>()
  readonly large = input<string>()
  readonly zoom = input<number>()
  readonly size = input<number>()
  readonly zoomChange = output<{ zoom: number }>()
  /** The class on <us-image-lens>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createImageLens({
    src: undefined as unknown as string,
    alt: undefined as unknown as string,
    large: undefined,
    zoom: undefined,
    size: undefined,
    onZoomChange: (event) => this.zoomChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setSrc(this.src()))
    effect(() => this.controller.setAlt(this.alt()))
    effect(() => this.controller.setLarge(this.large()))
    effect(() => this.controller.setZoom(this.zoom()))
    effect(() => this.controller.setSize(this.size()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="image-lens"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'image-lens', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
