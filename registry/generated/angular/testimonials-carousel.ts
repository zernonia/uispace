// Generated from registry/testimonials-carousel/testimonials-carousel.spec.mjs: edit the spec, then run `pnpm generate`.
// One big quote at a time, sliding in from the side you are heading; it moves on by itself and pauses while you read.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createTestimonialsCarousel, type Quote } from '@uispace/core/blocks/testimonials-carousel'

@Component({
  selector: 'us-testimonials-carousel',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="testimonials-carousel" data-block aria-roledescription="carousel" aria-label="Testimonials" data-us [attr.data-direction]="state().direction" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head"><h2>{{ state().heading }}</h2></header>
      }
      <div data-slot="testimonials-carousel-stage" [attr.aria-live]="state().live">
        @for (q of state().items; track q.id) {
          <div data-slot="testimonials-carousel-slide" role="group" aria-roledescription="slide" [attr.aria-label]="q.label" [attr.data-active]="q.active ? '' : undefined">
            <blockquote><p>{{ q.quote }}</p></blockquote>
            <div data-slot="testimonials-carousel-author">
              <span data-slot="testimonials-carousel-avatar" aria-hidden="true">
                @if (q.avatar) {
                  <img data-slot="testimonials-carousel-image" alt draggable="false" decoding="async" [attr.src]="q.avatar" />
                }
                {{ q.initials }}
              </span>
              <span><strong>{{ q.name }}</strong><span>{{ q.role }}</span></span>
            </div>
          </div>
        }
      </div>
      <div data-slot="testimonials-carousel-controls">
        <button type="button" data-slot="testimonials-carousel-arrow" aria-label="Previous quote" (click)="controller.prev()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>
        </button>
        <div data-slot="testimonials-carousel-dots">
          @for (q of state().items; track q.id) {
            <button type="button" data-slot="testimonials-carousel-dot" [attr.aria-label]="q.dot" [attr.aria-current]="q.active ? 'true' : undefined" (click)="controller.show(q.n)"></button>
          }
        </div>
        <button type="button" data-slot="testimonials-carousel-arrow" aria-label="Next quote" (click)="controller.next()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>
        </button>
      </div>
    </section>
  `,
})
export class TestimonialsCarousel {
  readonly heading = input<string>()
  readonly items = input.required<Quote[]>()
  readonly interval = input<number>()

  /** The class on <us-testimonials-carousel>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createTestimonialsCarousel({
    heading: undefined,
    items: [] as Quote[],
    interval: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setInterval(this.interval()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="testimonials-carousel"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'testimonials-carousel', controller: this.controller, agent: {'actions':{'next':'Show the next quote.','prev':'Show the quote before.','show':'Show one quote by its index.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
