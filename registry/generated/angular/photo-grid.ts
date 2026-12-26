// Generated from registry/photo-grid/photo-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A photo story: a cover to zoom into and the rest as a grid that opens in a lightbox.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createPhotoGrid, type LightboxItem } from '@uispace/core/blocks/photo-grid'
import { ImageZoom } from './image-zoom'
import { Lightbox } from './lightbox'

@Component({
  selector: 'us-photo-grid',
  imports: [ImageZoom, Lightbox],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="photo-grid" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="photo-grid-grid">
        <figure data-slot="photo-grid-cover">
          <us-image-zoom [src]="state().cover" [alt]="state().coverAlt"></us-image-zoom>
          <figcaption>{{ state().story }}</figcaption>
        </figure>
        <div data-slot="photo-grid-rest">
          <us-lightbox [items]="state().photos" (openChange)="controller.open($event.item, $event.open)"></us-lightbox>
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
  /** The class on <us-photo-grid>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="photo-grid"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'photo-grid', controller: this.controller, agent: {'actions':[]} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
