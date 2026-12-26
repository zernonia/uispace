// Generated from registry/gallery-coverflow/gallery-coverflow.spec.mjs: edit the spec, then run `pnpm generate`.
// A gallery: covers to flick through, with the one in front described below.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createGalleryCoverflow, type GalleryItem } from '@uispace/core/blocks/gallery-coverflow'
import { Coverflow } from './coverflow'

@Component({
  selector: 'us-gallery-coverflow',
  imports: [Coverflow],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="gallery-coverflow" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <us-coverflow [items]="state().items" (change)="controller.at($event.index)"></us-coverflow>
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
  /** The class on <us-gallery-coverflow>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="gallery-coverflow"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'gallery-coverflow', controller: this.controller, agent: {'actions':{'at':'Bring a cover to the front by its index.'}} })
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
