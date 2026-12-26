// Generated from registry/reviews-summary/reviews-summary.spec.mjs: edit the spec, then run `pnpm generate`.
// Product reviews: the average and a bar per star count that grow in and filter the reviews when chosen, each review with a Helpful count.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createReviewsSummary, type Review } from '@uispace/core/blocks/reviews-summary'

@Component({
  selector: 'us-reviews-summary',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="reviews-summary" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <aside data-slot="reviews-summary-side">
        <h2>{{ state().heading }}</h2>
        <p data-slot="reviews-summary-avg">
          <b>{{ state().avg }}</b>
          <span data-slot="reviews-summary-stars" role="img" [attr.aria-label]="state().starsLabel" [style.--fill]="state().fill"></span>
          <small>{{ state().total }}</small>
        </p>
        <ul data-slot="reviews-summary-bars">
          @for (b of state().bars; track b.id) {
            <li>
              <button type="button" [attr.aria-pressed]="b.on ? 'true' : 'false'" (click)="controller.filter(b.s)" [style.--pct]="b.pct" [style.--i]="b.i">
                <span aria-hidden="true">{{ b.s }} ★</span>
                <i aria-hidden="true"></i>
                <small aria-hidden="true">{{ b.n }}</small>
                <span data-slot="sr-only">{{ b.label }}</span>
              </button>
            </li>
          }
        </ul>
      </aside>
      <ul data-slot="reviews-summary-list" aria-live="polite">
        @for (r of state().reviews; track r.id) {
          <li data-slot="reviews-summary-review" [style.--i]="r.i">
            <p data-slot="reviews-summary-head">
              <span data-slot="reviews-summary-stars" role="img" [attr.aria-label]="r.starsLabel" [style.--fill]="r.stars"></span>
              <b>{{ r.title }}</b>
            </p>
            <p>{{ r.text }}</p>
            <p data-slot="reviews-summary-meta">
              <span>
                {{ r.author }}
                 · 
                {{ r.date }}
                @if (r.verified) {
                  <em>Verified</em>
                }
              </span>
              <button type="button" [attr.aria-pressed]="r.helped ? 'true' : 'false'" (click)="controller.helpful(r.id)">{{ r.count }}</button>
            </p>
          </li>
        }
      </ul>
    </section>
  `,
})
export class ReviewsSummary {
  readonly heading = input<string>()
  readonly reviews = input.required<Review[]>()
  readonly helpful = output<{ id: string }>()
  /** The class on <us-reviews-summary>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createReviewsSummary({
    heading: undefined,
    reviews: [] as Review[],
    onHelpful: (event) => this.helpful.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setReviews(this.reviews()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="reviews-summary"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'reviews-summary', controller: this.controller, agent: {'actions':{'filter':'Show only reviews with this many stars (1 to 5). The same number again shows every review.','helpful':'Mark a review helpful: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
