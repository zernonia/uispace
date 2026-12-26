// Generated from registry/features-alternating/features-alternating.spec.mjs: edit the spec, then run `pnpm generate`.
// Features in rows that swap sides, words on one side and a picture or a chart on the other, each row sliding in from its own side.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createFeaturesAlternating, type FeatureRow } from '@uispace/core/blocks/features-alternating'

@Component({
  selector: 'us-features-alternating',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="features-alternating" data-block data-us [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head"><h2>{{ state().heading }}</h2></header>
      }
      <div data-slot="features-alternating-list">
        @for (r of state().rows; track r.id) {
          <article data-slot="features-alternating-row" [attr.data-id]="r.id" [attr.data-flip]="r.flip ? '' : undefined" [attr.data-visible]="r.visible ? '' : undefined">
            <div data-slot="features-alternating-copy">
              @if (r.eyebrow) {
                <p data-slot="features-alternating-eyebrow">{{ r.eyebrow }}</p>
              }
              <h3>{{ r.title }}</h3>
              <p>{{ r.text }}</p>
              <ul>
                @for (p of r.points; track p.id) {
                  <li>{{ p.text }}</li>
                }
              </ul>
            </div>
            @if (r.image) {
              <img data-slot="features-alternating-image" draggable="false" decoding="async" [attr.src]="r.image" [attr.alt]="r.alt" />
            } @else {
              <div data-slot="features-alternating-art" aria-hidden="true">
                <div data-slot="features-alternating-bars">
                  @for (b of r.bars; track b.id) {
                    <span [style.--h]="b.h" [style.--i]="b.i"></span>
                  }
                </div>
              </div>
            }
          </article>
        }
      </div>
    </section>
  `,
})
export class FeaturesAlternating {
  readonly heading = input<string>()
  readonly items = input.required<FeatureRow[]>()

  /** The class on <us-features-alternating>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFeaturesAlternating({
    heading: undefined,
    items: [] as FeatureRow[],
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="features-alternating"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'features-alternating', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
