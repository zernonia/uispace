// Generated from registry/product-reviews/product-reviews.spec.mjs: edit the spec, then run `pnpm generate`.
// Product reviews: the rating summary (pick a row of stars to filter) beside the reviews.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createProductReviews, type ReviewItem } from '@uispace/core/blocks/product-reviews'
import { RatingSummary } from './rating-summary'

@Component({
  selector: 'us-product-reviews',
  imports: [RatingSummary],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="product-reviews" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="product-reviews-grid">
        <us-rating-summary [counts]="state().counts" (filter)="controller.filter($event.stars)"></us-rating-summary>
        <div data-slot="product-reviews-list">
          <p data-slot="block-note" aria-live="polite">{{ state().filterText }}</p>
          <ul>
            @for (r of state().shown; track r.id) {
              <li data-slot="product-reviews-item">
                <header>
                  <span data-slot="social-post-avatar" aria-hidden="true">
                    @if (r.avatar) {
                      <img alt decoding="async" [attr.src]="r.avatar" />
                    }
                    {{ r.initials }}
                  </span>
                  <div><b>{{ r.name }}</b><small>{{ r.date }}</small></div>
                  <span data-slot="product-reviews-stars" role="img" [attr.aria-label]="r.starsLabel">{{ r.stars }}</span>
                </header>
                <h3>{{ r.title }}</h3>
                <p>{{ r.text }}</p>
              </li>
            }
          </ul>
          @if (state().empty) {
            <p data-slot="block-note">No reviews with that rating yet.</p>
          }
        </div>
      </div>
    </section>
  `,
})
export class ProductReviews {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly reviews = input.required<ReviewItem[]>()
  readonly filter = output<{ stars: number | null }>()
  /** The class on <us-product-reviews>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createProductReviews({
    heading: undefined,
    subheading: undefined,
    reviews: [] as ReviewItem[],
    onFilter: (event) => this.filter.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setReviews(this.reviews()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="product-reviews"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'product-reviews', controller: this.controller, agent: {'actions':{'filter':'Show only reviews with this many stars (1 to 5); null shows every review.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
