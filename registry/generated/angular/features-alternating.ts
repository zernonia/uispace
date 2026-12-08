// Generated from registry/features-alternating/features-alternating.spec.mjs: edit the spec, then run `pnpm generate`.
// Features in rows that swap sides, words on one side and a chart on the other, each row sliding in from its own side.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createFeaturesAlternating, type FeatureRow } from '@uiverse/core/blocks/features-alternating'

@Component({
  selector: 'uv-features-alternating',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="features-alternating" data-block>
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
            <div data-slot="features-alternating-art" aria-hidden="true">
              <div data-slot="features-alternating-bars">
                @for (b of r.bars; track b.id) {
                  <span [style.--h]="b.h" [style.--i]="b.i"></span>
                }
              </div>
            </div>
          </article>
        }
      </div>
    </section>
  `,
})
export class FeaturesAlternating {
  readonly heading = input<string>()
  readonly items = input.required<FeatureRow[]>()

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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="features-alternating"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
