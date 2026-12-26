// Generated from registry/pie-chart/pie-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Slices open like a fan as the chart appears and re-divide smoothly on new data; pointing at a slice or its entry pulls it out and shows its share.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createPieChart, type PieDatum } from '@uispace/core/pie-chart'

@Component({
  selector: 'us-pie-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="pie-chart" data-us [attr.class]="hostClass()">
      <div data-slot="pie-chart-plot" tabindex="0" role="application" aria-roledescription="chart" [attr.aria-label]="state().summary">
        <svg data-slot="pie-chart-svg" viewBox="0 0 200 200" aria-hidden="true">
          @for (s of state().slices; track s.id) {
            <path data-slot="pie-chart-slice" [attr.d]="s.path" [attr.data-active]="s.active ? '' : undefined" [attr.data-dim]="s.dim ? '' : undefined" [style.--c]="s.color" [style.--dx]="s.dx" [style.--dy]="s.dy"></path>
          }
        </svg>
        @if (state().tip) {
          <div data-slot="pie-chart-tip" aria-hidden="true">
            <small>{{ state().tip?.label ?? '' }}</small>
            <b>{{ state().tip?.share ?? '' }}</b>
            <span>{{ state().tip?.value ?? '' }}</span>
          </div>
        }
      </div>
      <ul data-slot="pie-chart-legend">
        @for (s of state().slices; track s.id) {
          <li>
            <button type="button" data-slot="pie-chart-entry" [attr.data-active]="s.active ? '' : undefined" (pointerenter)="controller.highlight(s.index)" (pointerleave)="controller.highlight(-1)" (focus)="controller.highlight(s.index)" (blur)="controller.highlight(-1)" [style.--c]="s.color">
              <i aria-hidden="true"></i>
              <span>{{ s.label }}</span>
              <b>{{ s.share }}</b>
            </button>
          </li>
        }
      </ul>
    </figure>
  `,
})
export class PieChart {
  readonly data = input.required<PieDatum[]>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-pie-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPieChart({
    data: [] as PieDatum[],
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="pie-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'pie-chart', controller: this.controller, agent: {'actions':{'highlight':'Pull out one slice and show its share by its index; -1 clears it.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
