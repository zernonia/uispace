// Generated from registry/testimonials-grid/testimonials-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A wall of reviews in staggered columns, each with its stars; a button brings in the rest, rising into place one by one.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createTestimonialsGrid, type Review } from '@uispace/core/blocks/testimonials-grid'

@Component({
  selector: 'us-testimonials-grid',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="testimonials-grid" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="block-head"><h2>{{ state().title }}</h2><p>{{ state().subtitle }}</p></header>
      <div data-slot="testimonials-grid-wall">
        @for (c of state().cards; track c.id) {
          <figure data-slot="testimonials-grid-card" [style.--i]="c.index">
            <p data-slot="testimonials-grid-stars">
              <span aria-hidden="true">{{ c.stars }}</span>
              <span data-slot="sr-only">{{ c.rated }}</span>
            </p>
            <blockquote><p>{{ c.quote }}</p></blockquote>
            <figcaption>
              <span data-slot="testimonials-grid-avatar" aria-hidden="true">
                @if (c.avatar) {
                  <img data-slot="testimonials-grid-image" alt draggable="false" decoding="async" [attr.src]="c.avatar" />
                }
                {{ c.initials }}
              </span>
              <span><strong>{{ c.name }}</strong><span>{{ c.role }}</span></span>
            </figcaption>
          </figure>
        }
      </div>
      @if (state().more) {
        <div data-slot="testimonials-grid-more">
          <button type="button" data-slot="button" data-variant="outline" (click)="controller.showAll()">{{ state().rest }}</button>
        </div>
      }
    </section>
  `,
})
export class TestimonialsGrid {
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly items = input.required<Review[]>()
  readonly limit = input<number>()

  /** The class on <us-testimonials-grid>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createTestimonialsGrid({
    title: undefined as unknown as string,
    subtitle: undefined,
    items: [] as Review[],
    limit: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setLimit(this.limit()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="testimonials-grid"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'testimonials-grid', controller: this.controller, agent: {'actions':{'showAll':'Show the rest of the reviews.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
