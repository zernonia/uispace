// Generated from registry/rating-summary/rating-summary.spec.mjs: edit the spec, then run `pnpm generate`.
// A ratings summary: the average with partly filled stars and a bar per star that grows in; choosing a bar filters the reviews by it.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createRatingSummary } from '@uispace/core/rating-summary'

@Component({
  selector: 'us-rating-summary',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="rating-summary" data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="rating-summary-score">
        <b>{{ state().average }}</b>
        <span data-slot="rating-summary-stars" role="img" [attr.aria-label]="state().aria">
          @for (s of state().stars; track s.id) {
            <i [style.--fill]="s.fill"></i>
          }
        </span>
        <small>{{ state().total }}</small>
      </div>
      <ul data-slot="rating-summary-bars">
        @for (r of state().rows; track r.stars) {
          <li [style.--i]="r.i">
            <button type="button" data-slot="rating-summary-row" [attr.aria-pressed]="r.on ? 'true' : 'false'" (click)="controller.filter(r.stars)">
              <span>{{ r.label }}</span>
              <span data-slot="rating-summary-track" aria-hidden="true">
                <span data-slot="rating-summary-fill" [style.--pct]="r.pct"></span>
              </span>
              <span data-slot="rating-summary-count">{{ r.share }}</span>
            </button>
          </li>
        }
      </ul>
    </section>
  `,
})
export class RatingSummary {
  readonly counts = input.required<number[]>()
  readonly label = input<string>()
  readonly filter = output<{ stars: number | null }>()
  /** The class on <us-rating-summary>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createRatingSummary({
    counts: [] as number[],
    label: undefined,
    onFilter: (event) => this.filter.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setCounts(this.counts()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="rating-summary"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'rating-summary', controller: this.controller, agent: {'actions':{'filter':'Show only reviews with this many stars (1 to 5). The same number again shows every review.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
