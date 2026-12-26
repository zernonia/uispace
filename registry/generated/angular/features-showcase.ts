// Generated from registry/features-showcase/features-showcase.spec.mjs: edit the spec, then run `pnpm generate`.
// Features beside the product: pick one and the app’s screen for it slides in. It moves on by itself, a bar filling under the current feature, and pauses while you look.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createFeaturesShowcase, type ShowcaseItem } from '@uispace/core/blocks/features-showcase'

@Component({
  selector: 'us-features-showcase',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="features-showcase" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.data-paused]="state().paused ? '' : undefined" [attr.data-auto]="state().auto ? '' : undefined" [attr.class]="hostClass()" [style.--duration]="state().duration">
      <header data-slot="features-showcase-head">
        @if (state().eyebrow) {
          <p data-slot="block-eyebrow">{{ state().eyebrow }}</p>
        }
        <h2>{{ state().title }}</h2>
        @if (state().subtitle) {
          <p>{{ state().subtitle }}</p>
        }
      </header>
      <div data-slot="features-showcase-layout">
        <div data-slot="features-showcase-list" role="tablist" aria-label="Features" aria-orientation="vertical">
          @for (t of state().tabs; track t.id) {
            <button type="button" role="tab" data-slot="features-showcase-tab" [attr.data-id]="t.id" [attr.aria-selected]="t.active ? 'true' : 'false'" [attr.tabindex]="t.active ? 0 : -1" (click)="controller.select(t.id)">
              <strong>{{ t.title }}</strong>
              <span>{{ t.text }}</span>
              <i data-slot="features-showcase-progress" aria-hidden="true"></i>
            </button>
          }
        </div>
        <div data-slot="features-showcase-stage" role="tabpanel" aria-label="Preview">
          @for (sc of state().screens; track sc.id) {
            <div data-slot="features-showcase-screen" [attr.data-side]="sc.side">
              <div data-slot="app-window" aria-hidden="true">
                <div data-slot="app-chrome">
                  <i></i>
                  <i></i>
                  <i></i>
                  @if (sc.app.url) {
                    <span data-slot="app-url">{{ sc.app.url }}</span>
                  }
                </div>
                <div data-slot="app-body">
                  <div data-slot="app-side">
                    <div data-slot="app-brand"><b>{{ sc.app.mark }}</b><span>{{ sc.app.name }}</span></div>
                    @for (nv of sc.app.nav; track nv.id) {
                      <span data-slot="app-nav" [attr.data-active]="nv.active ? '' : undefined">{{ nv.label }}</span>
                    }
                  </div>
                  <div data-slot="app-main">
                    <div data-slot="app-head">
                      <strong>{{ sc.app.heading }}</strong>
                      @if (sc.app.action) {
                        <span data-slot="app-action">{{ sc.app.action }}</span>
                      }
                    </div>
                    @if (sc.app.hasStats) {
                      <div data-slot="app-stats">
                        @for (st of sc.app.stats; track st.id) {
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
                        @for (co of sc.app.columns; track co.id) {
                          <span>{{ co.label }}</span>
                        }
                      </div>
                      @for (rw of sc.app.rows; track rw.id) {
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
          }
        </div>
      </div>
    </section>
  `,
})
export class FeaturesShowcase {
  readonly eyebrow = input<string>()
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly items = input.required<ShowcaseItem[]>()
  readonly interval = input<number>()

  /** The class on <us-features-showcase>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFeaturesShowcase({
    eyebrow: undefined,
    title: undefined as unknown as string,
    subtitle: undefined,
    items: [] as ShowcaseItem[],
    interval: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setEyebrow(this.eyebrow()))
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setInterval(this.interval()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="features-showcase"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'features-showcase', controller: this.controller, agent: {'actions':{'select':'Show one feature: pass its id. This stops the rotation.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
