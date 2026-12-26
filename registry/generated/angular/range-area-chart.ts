// Generated from registry/range-area-chart/range-area-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A band from low to high with a line through the typical value: the band opens out from its middle, morphs to new data, and the point under the pointer shows its range.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createRangeAreaChart, type RangePoint } from '@uispace/core/range-area-chart'

@Component({
  selector: 'us-range-area-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="range-area-chart" data-us [attr.class]="hostClass()">
      <div data-slot="range-area-chart-plot" tabindex="0" role="application" aria-roledescription="chart" [attr.aria-label]="state().summary">
        @for (tick of state().ticks; track tick.id) {
          <span data-slot="range-area-chart-tick" aria-hidden="true" [style.--y]="tick.y + '%'">{{ tick.label }}</span>
        }
        <svg data-slot="range-area-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path data-slot="range-area-chart-band" [attr.d]="state().band"></path>
          <path data-slot="range-area-chart-edge" [attr.d]="state().upper"></path>
          <path data-slot="range-area-chart-edge" [attr.d]="state().lower"></path>
          @if (state().line) {
            <path data-slot="range-area-chart-line" [attr.d]="state().line"></path>
          }
        </svg>
        @if (state().tip) {
          <div data-slot="range-area-chart-cursor" aria-hidden="true" [attr.data-side]="state().tip?.side ?? 'right'" [style.--x]="(state().tip?.x ?? 0) + '%'">
            <span data-slot="range-area-chart-span" [style.--hi]="state().tip?.hi ?? '0%'" [style.--lo]="state().tip?.lo ?? '0%'"></span>
            @if (state().tip?.mid) {
              <span data-slot="range-area-chart-dot" [style.--y]="state().tip?.mid ?? '0%'"></span>
            }
            <div data-slot="range-area-chart-tip">
              <small>{{ state().tip?.label ?? '' }}</small>
              <b>{{ state().tip?.range ?? '' }}</b>
              @if (state().tip?.value) {
                <span>
                  {{ (state().tip?.name ?? '') + ' ' + (state().tip?.value ?? '') }}
                </span>
              }
            </div>
          </div>
        }
      </div>
      <div data-slot="range-area-chart-labels" aria-hidden="true">
        @for (l of state().labels; track l.id) {
          <span data-slot="range-area-chart-label" [attr.data-edge]="l.edge" [attr.data-minor]="l.minor ? '' : undefined" [style.--x]="l.x + '%'">{{ l.label }}</span>
        }
      </div>
    </figure>
  `,
})
export class RangeAreaChart {
  readonly data = input.required<RangePoint[]>()
  readonly label = input<string>()
  readonly curve = input<'smooth' | 'linear'>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-range-area-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createRangeAreaChart({
    data: [] as RangePoint[],
    label: undefined,
    curve: undefined,
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setCurve(this.curve()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="range-area-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'range-area-chart', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
