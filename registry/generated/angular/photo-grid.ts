// Generated from registry/photo-grid/photo-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A photo story: a cover to zoom into and the rest as a grid that opens in a lightbox.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createPhotoGrid, type LightboxItem } from '@uiverse/core/blocks/photo-grid'
import { ImageZoom } from './image-zoom'
import { Lightbox } from './lightbox'

@Component({
  selector: 'uv-photo-grid',
  imports: [NgTemplateOutlet, ImageZoom, Lightbox],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="photo-grid" data-block [attr.data-visible]="state().visible ? '' : undefined">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="photo-grid-grid">
        <figure data-slot="photo-grid-cover">
          <uv-image-zoom [src]="state().cover" [alt]="state().coverAlt"></uv-image-zoom>
          <figcaption>{{ state().story }}</figcaption>
        </figure>
        <div data-slot="photo-grid-rest">
          <uv-lightbox [items]="state().photos" (openChange)="controller.open($event.item, $event.open)"></uv-lightbox>
          <p data-slot="block-note" aria-live="polite">{{ state().viewing }}</p>
        </div>
      </div>
    </section>
  `,
})
export class PhotoGrid {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly cover = input.required<string>()
  readonly coverAlt = input<string>()
  readonly photos = input.required<LightboxItem[]>()
  readonly story = input<string>()
  readonly open = output<{ id: string }>()

  protected readonly controller = createPhotoGrid({
    heading: undefined,
    subheading: undefined,
    cover: undefined as unknown as string,
    coverAlt: undefined,
    photos: [] as LightboxItem[],
    story: undefined,
    onOpen: (event) => this.open.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setCover(this.cover()))
    effect(() => this.controller.setCoverAlt(this.coverAlt()))
    effect(() => this.controller.setPhotos(this.photos()))
    effect(() => this.controller.setStory(this.story()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="photo-grid"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
