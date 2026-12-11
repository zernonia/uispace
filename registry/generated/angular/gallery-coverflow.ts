// Generated from registry/gallery-coverflow/gallery-coverflow.spec.mjs: edit the spec, then run `pnpm generate`.
// A gallery: covers to flick through, with the one in front described below.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createGalleryCoverflow, type GalleryItem } from '@uiverse/core/blocks/gallery-coverflow'
import { Coverflow } from './coverflow'

@Component({
  selector: 'uv-gallery-coverflow',
  imports: [NgTemplateOutlet, Coverflow],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="gallery-coverflow" data-block [attr.data-visible]="state().visible ? '' : undefined">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <uv-coverflow [items]="state().items" (change)="controller.at($event.index)"></uv-coverflow>
      <div data-slot="gallery-coverflow-caption" aria-live="polite">
        <small>{{ state().counter }} · {{ state().meta }}</small>
        <h3>{{ state().title }}</h3>
        <p>{{ state().text }}</p>
      </div>
    </section>
  `,
})
export class GalleryCoverflow {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly items = input.required<GalleryItem[]>()
  readonly change = output<{ id: string; index: number }>()

  protected readonly controller = createGalleryCoverflow({
    heading: undefined,
    subheading: undefined,
    items: [] as GalleryItem[],
    onChange: (event) => this.change.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="gallery-coverflow"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
