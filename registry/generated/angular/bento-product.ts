// Generated from registry/bento-product/bento-product.spec.mjs: edit the spec, then run `pnpm generate`.
// A bento of product moments: each card carries a fragment of real interface — a number counting up, bars growing, a command palette typing, a list and a feed filling in — as the grid scrolls into view.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createBentoProduct, type BentoCard } from '@uispace/core/blocks/bento-product'

@Component({
  selector: 'us-bento-product',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="bento-product" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="bento-product-head">
        @if (state().eyebrow) {
          <p data-slot="block-eyebrow">{{ state().eyebrow }}</p>
        }
        <h2>{{ state().title }}</h2>
        @if (state().subtitle) {
          <p>{{ state().subtitle }}</p>
        }
      </header>
      <ul data-slot="bento-product-grid">
        @for (c of state().cards; track c.id) {
          <li data-slot="bento-product-card" [attr.data-kind]="c.kind" [style.--i]="c.index">
            <div data-slot="bento-product-ui" aria-hidden="true">
              @if (c.kind === 'metric') {
                <div data-slot="bento-product-metric"><b>{{ c.figure }}</b><small>{{ c.caption }}</small></div>
              }
              @if (c.kind === 'bars') {
                <div data-slot="bento-product-bars">
                  <div>
                    @for (b of c.bars; track b.id) {
                      <span [attr.data-last]="b.last ? '' : undefined" [style.--h]="b.h" [style.--i]="b.index"></span>
                    }
                  </div>
                  <small>{{ c.caption }}</small>
                </div>
              }
              @if (c.kind === 'command') {
                <div data-slot="bento-product-command">
                  <p data-slot="bento-product-query"><kbd>⌘K</kbd><span>{{ c.typed }}</span><i></i></p>
                  <ul>
                    @for (l of c.lines; track l.id) {
                      <li data-slot="bento-product-line" [attr.data-tone]="l.tone" [style.--i]="l.index">
                        <i aria-hidden="true">{{ l.avatar }}</i>
                        <span>{{ l.label }}</span>
                        @if (l.meta) {
                          <small>{{ l.meta }}</small>
                        }
                        <kbd>↵</kbd>
                      </li>
                    }
                  </ul>
                </div>
              }
              @if (c.kind === 'list' || c.kind === 'activity') {
                <ul data-slot="bento-product-list">
                  @for (l of c.lines; track l.id) {
                    <li data-slot="bento-product-line" [attr.data-tone]="l.tone" [style.--i]="l.index">
                      <i aria-hidden="true">{{ l.avatar }}</i>
                      <span>{{ l.label }}</span>
                      @if (l.meta) {
                        <small>{{ l.meta }}</small>
                      }
                    </li>
                  }
                </ul>
              }
            </div>
            <div data-slot="bento-product-copy">
              @if (c.eyebrow) {
                <p data-slot="bento-product-eyebrow">{{ c.eyebrow }}</p>
              }
              <h3>{{ c.title }}</h3>
              <p>{{ c.text }}</p>
            </div>
          </li>
        }
      </ul>
    </section>
  `,
})
export class BentoProduct {
  readonly eyebrow = input<string>()
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly cards = input.required<BentoCard[]>()

  /** The class on <us-bento-product>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createBentoProduct({
    eyebrow: undefined,
    title: undefined as unknown as string,
    subtitle: undefined,
    cards: [] as BentoCard[],
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setEyebrow(this.eyebrow()))
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setCards(this.cards()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="bento-product"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'bento-product', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
