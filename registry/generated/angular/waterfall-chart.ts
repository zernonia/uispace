// Generated from registry/waterfall-chart/waterfall-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// How a starting figure becomes the final one: each change floats from the running total, rising or falling in turn, connectors carry the level across, and totals stand on the baseline.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createWaterfallChart, type WaterfallStep } from '@uispace/core/waterfall-chart'

@Component({
  selector: 'us-waterfall-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="waterfall-chart" data-us [attr.class]="hostClass()">
      <div data-slot="waterfall-chart-key" aria-hidden="true">
        <span data-kind="up">{{ 'Increase' }}</span>
        <span data-kind="down">{{ 'Decrease' }}</span>
        <span data-kind="total">{{ 'Total' }}</span>
      </div>
      <div data-slot="waterfall-chart-plot" tabindex="0" role="application" aria-roledescription="chart" [attr.aria-label]="state().summary" [attr.data-shown]="state().shown ? '' : undefined" [style.--zero]="state().zero">
        @for (tick of state().ticks; track tick.id) {
          <span data-slot="waterfall-chart-tick" aria-hidden="true" [style.--y]="tick.y + '%'">{{ tick.label }}</span>
        }
        <div data-slot="waterfall-chart-steps" aria-hidden="true">
          @for (s of state().steps; track s.id) {
            <div data-slot="waterfall-chart-step" [attr.data-kind]="s.kind" [attr.data-active]="s.active ? '' : undefined" [attr.data-dim]="s.dim ? '' : undefined" [style.--i]="s.index">
              <span data-slot="waterfall-chart-bar" [style.--top]="s.top" [style.--h]="s.h"><b>{{ s.value }}</b></span>
              @if (s.link) {
                <i data-slot="waterfall-chart-link" [style.--y]="s.link"></i>
              }
              <span data-slot="waterfall-chart-label">{{ s.label }}</span>
            </div>
          }
        </div>
        @if (state().tip) {
          <div data-slot="waterfall-chart-tip" aria-hidden="true" [attr.data-side]="state().tip?.side ?? 'right'" [attr.data-kind]="state().tip?.kind ?? ''" [style.--x]="(state().tip?.x ?? 0) + '%'">
            <small>{{ state().tip?.label ?? '' }}</small>
            <b>{{ state().tip?.change ?? '' }}</b>
            <span>{{ 'Running total ' + (state().tip?.total ?? '') }}</span>
          </div>
        }
      </div>
    </figure>
  `,
})
export class WaterfallChart {
  readonly data = input.required<WaterfallStep[]>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-waterfall-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createWaterfallChart({
    data: [] as WaterfallStep[],
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="waterfall-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'waterfall-chart', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
