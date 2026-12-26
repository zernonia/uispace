// Generated from registry/hero-product/hero-product.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with the product in it: a tight headline with one phrase underlined by hand, then a window of the real app that rises and un-tilts as it scrolls in, its rows arriving one by one.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createHeroProduct, type HeroAction, type AppScreen } from '@uispace/core/blocks/hero-product'

@Component({
  selector: 'us-hero-product',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="hero-product" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="hero-product-copy">
        @if (state().badge) {
          <span data-slot="hero-product-badge">{{ state().badge }}</span>
        }
        <h1 data-slot="hero-product-title">
          {{ state().before }}
          @if (state().mark) {
            <mark data-slot="hero-product-mark">
              {{ state().mark }}
              <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                <path d="M4 14 C 60 5, 140 4, 296 9 M 30 17 C 110 11, 200 11, 270 14" pathLength="1"></path>
              </svg>
            </mark>
          }
          {{ state().after }}
        </h1>
        @if (state().subtitle) {
          <p data-slot="hero-product-subtitle">{{ state().subtitle }}</p>
        }
        <div data-slot="hero-product-actions">
          <button type="button" data-slot="button" data-variant="solid" data-size="lg" (click)="controller.act('primary')">{{ state().primary }}</button>
          @if (state().secondary) {
            <button type="button" data-slot="button" data-variant="outline" data-size="lg" (click)="controller.act('secondary')">{{ state().secondary }}</button>
          }
        </div>
        @if (state().note) {
          <p data-slot="hero-product-note">{{ state().note }}</p>
        }
      </div>
      <div data-slot="hero-product-stage">
        <div data-slot="app-window" aria-hidden="true">
          <div data-slot="app-chrome">
            <i></i>
            <i></i>
            <i></i>
            @if (state().app.url) {
              <span data-slot="app-url">{{ state().app.url }}</span>
            }
          </div>
          <div data-slot="app-body">
            <div data-slot="app-side">
              <div data-slot="app-brand">
                <b>{{ state().app.mark }}</b>
                <span>{{ state().app.name }}</span>
              </div>
              @for (nv of state().app.nav; track nv.id) {
                <span data-slot="app-nav" [attr.data-active]="nv.active ? '' : undefined">{{ nv.label }}</span>
              }
            </div>
            <div data-slot="app-main">
              <div data-slot="app-head">
                <strong>{{ state().app.heading }}</strong>
                @if (state().app.action) {
                  <span data-slot="app-action">{{ state().app.action }}</span>
                }
              </div>
              @if (state().app.hasStats) {
                <div data-slot="app-stats">
                  @for (st of state().app.stats; track st.id) {
                    <div data-slot="app-stat" [style.--i]="st.index">
                      <small>{{ st.label }}</small>
                      <b>{{ st.value }}</b>
                      @if (st.delta) {
                        <em>{{ st.delta }}</em>
                      }
                    </div>
                  }
                </div>
              }
              <div data-slot="app-table">
                <div data-slot="app-row" data-head>
                  @for (co of state().app.columns; track co.id) {
                    <span>{{ co.label }}</span>
                  }
                </div>
                @for (rw of state().app.rows; track rw.id) {
                  <div data-slot="app-row" [style.--i]="rw.index">
                    <span data-slot="app-lead"><i>{{ rw.avatar }}</i>{{ rw.lead }}</span>
                    @for (ce of rw.cells; track ce.id) {
                      <span>{{ ce.text }}</span>
                    }
                    @if (rw.status) {
                      <span>
                        <em data-slot="app-status" [attr.data-tone]="rw.tone">{{ rw.status }}</em>
                      </span>
                    }
                  </div>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroProduct {
  readonly badge = input<string>()
  readonly title = input.required<string>()
  readonly highlight = input<string>()
  readonly subtitle = input<string>()
  readonly primary = input<string>()
  readonly secondary = input<string>()
  readonly note = input<string>()
  readonly app = input.required<AppScreen>()
  readonly action = output<HeroAction>()
  /** The class on <us-hero-product>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHeroProduct({
    badge: undefined,
    title: undefined as unknown as string,
    highlight: undefined,
    subtitle: undefined,
    primary: undefined,
    secondary: undefined,
    note: undefined,
    app: undefined as unknown as AppScreen,
    onAction: (event) => this.action.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setBadge(this.badge()))
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setHighlight(this.highlight()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setPrimary(this.primary()))
    effect(() => this.controller.setSecondary(this.secondary()))
    effect(() => this.controller.setNote(this.note()))
    effect(() => this.controller.setApp(this.app()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="hero-product"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'hero-product', controller: this.controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
