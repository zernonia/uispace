// Generated from registry/pyramid-chart/pyramid-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Two sides compared row by row on one scale, like a population pyramid: bars grow out from a centre column of labels, the row under the pointer lights with both values and the gap, and a side heading toggles it.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createPyramidChart, type PyramidRow } from '@uispace/core/pyramid-chart'

@Component({
  selector: 'us-pyramid-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="pyramid-chart" data-us [attr.class]="hostClass()">
      <div data-slot="pyramid-chart-sides" role="group" aria-label="Sides">
        @for (s of state().sides; track s.id) {
          <button type="button" data-slot="pyramid-chart-side" [attr.data-side]="s.id" [attr.aria-pressed]="s.on ? 'true' : 'false'" (click)="controller.toggle(s.id)" [style.--c]="s.color">
            <i aria-hidden="true"></i>
            <span>{{ s.label }}</span>
            <b>{{ s.total }}</b>
          </button>
        }
      </div>
      <div data-slot="pyramid-chart-plot" tabindex="0" role="application" aria-roledescription="chart" [attr.aria-label]="state().summary">
        @for (r of state().rows; track r.id) {
          <div data-slot="pyramid-chart-row" [attr.data-active]="r.active ? '' : undefined" [attr.data-dim]="r.dim ? '' : undefined" [style.--i]="r.index">
            <div data-slot="pyramid-chart-half" data-side="left">
              <span data-slot="pyramid-chart-bar" [style.--w]="r.left"><b>{{ r.leftValue }}</b></span>
            </div>
            <span data-slot="pyramid-chart-label">{{ r.label }}</span>
            <div data-slot="pyramid-chart-half" data-side="right">
              <span data-slot="pyramid-chart-bar" [style.--w]="r.right"><b>{{ r.rightValue }}</b></span>
            </div>
          </div>
        }
        @if (state().tip) {
          <div data-slot="pyramid-chart-tip" aria-hidden="true" [style.--y]="(state().tip?.y ?? 0) + '%'">
            <small>{{ state().tip?.label ?? '' }}</small>
            @for (t of (state().tip?.rows ?? []); track t.id) {
              <p data-slot="pyramid-chart-tip-row" [style.--c]="t.color"><i></i><span>{{ t.label }}</span><b>{{ t.value }}</b></p>
            }
            <em>{{ state().tip?.diff ?? '' }}</em>
          </div>
        }
      </div>
      <div data-slot="pyramid-chart-axis" aria-hidden="true">
        <div data-side="left">
          @for (t of state().ticks; track t.id) {
            <span [style.--at]="t.at">{{ t.label }}</span>
          }
        </div>
        <div data-side="right">
          @for (t of state().ticks; track t.id) {
            <span [style.--at]="t.at">{{ t.label }}</span>
          }
        </div>
      </div>
    </figure>
  `,
})
export class PyramidChart {
  readonly data = input.required<PyramidRow[]>()
  readonly left = input<string>()
  readonly right = input<string>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-pyramid-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPyramidChart({
    data: [] as PyramidRow[],
    left: undefined,
    right: undefined,
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setLeft(this.left()))
    effect(() => this.controller.setRight(this.right()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="pyramid-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'pyramid-chart', controller: this.controller, agent: {'actions':{'toggle':'Hide or show one side: pass \'left\' or \'right\'. One always stays.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
