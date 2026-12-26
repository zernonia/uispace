// Generated from registry/candlestick-chart/candlestick-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Open, high, low and close per period with volume underneath: candles grow out of their opening price in turn, and a crosshair tags the close on the axis with all four prices and the change.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createCandlestickChart, type Candle } from '@uispace/core/candlestick-chart'

@Component({
  selector: 'us-candlestick-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="candlestick-chart" data-us [attr.class]="hostClass()">
      <div data-slot="candlestick-chart-plot" tabindex="0" role="application" aria-roledescription="chart" [attr.aria-label]="state().summary">
        @for (tick of state().ticks; track tick.id) {
          <span data-slot="candlestick-chart-tick" aria-hidden="true" [style.--y]="tick.y + '%'">{{ tick.label }}</span>
        }
        <div data-slot="candlestick-chart-candles" aria-hidden="true">
          @for (c of state().candles; track c.id) {
            <div data-slot="candlestick-chart-candle" [attr.data-up]="c.up ? '' : undefined" [attr.data-active]="c.active ? '' : undefined" [attr.data-dim]="c.dim ? '' : undefined" [style.--i]="c.index">
              @if (c.vol) {
                <span data-slot="candlestick-chart-volume" [style.--v]="c.vol"></span>
              }
              <span data-slot="candlestick-chart-wick" [style.--top]="c.wickTop" [style.--h]="c.wickH"></span>
              <span data-slot="candlestick-chart-body" [style.--top]="c.top" [style.--h]="c.h"></span>
              <span data-slot="candlestick-chart-label" [attr.data-minor]="c.minor ? '' : undefined">{{ c.label }}</span>
            </div>
          }
        </div>
        @if (state().tip) {
          <div data-slot="candlestick-chart-cross" aria-hidden="true" [attr.data-side]="state().tip?.side ?? 'right'" [attr.data-up]="state().tip?.up ? '' : undefined" [style.--x]="(state().tip?.x ?? 0) + '%'" [style.--y]="(state().tip?.y ?? 0) + '%'">
            <span data-slot="candlestick-chart-price">{{ state().tip?.price ?? '' }}</span>
            <div data-slot="candlestick-chart-tip">
              <small>{{ state().tip?.label ?? '' }}</small>
              @for (r of (state().tip?.rows ?? []); track r.id) {
                <p data-slot="candlestick-chart-tip-row"><span>{{ r.label }}</span><b>{{ r.value }}</b></p>
              }
              <em>{{ state().tip?.change ?? '' }}</em>
              @if (state().tip?.volume) {
                <span data-slot="candlestick-chart-tip-volume">{{ 'Volume ' + (state().tip?.volume ?? '') }}</span>
              }
            </div>
          </div>
        }
      </div>
    </figure>
  `,
})
export class CandlestickChart {
  readonly data = input.required<Candle[]>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-candlestick-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCandlestickChart({
    data: [] as Candle[],
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="candlestick-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'candlestick-chart', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
