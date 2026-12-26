// Generated from registry/funnel-chart/funnel-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Stages as bars as wide as their share of the first, growing out from the centre one after another, with the conversion between each pair.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createFunnelChart, type ChartDatum } from '@uispace/core/funnel-chart'

@Component({
  selector: 'us-funnel-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="funnel-chart" data-us [attr.class]="hostClass()">
      <ol data-slot="funnel-chart-stages">
        @for (st of state().stages; track st.id) {
          <li data-slot="funnel-chart-stage" [style.--i]="st.index" [style.--w]="st.width">
            @if (st.step) {
              <p data-slot="funnel-chart-step"><b>{{ st.step }}</b> continue · {{ st.drop }}</p>
            }
            <div data-slot="funnel-chart-row">
              <span data-slot="funnel-chart-label">{{ st.label }}</span>
              <span data-slot="funnel-chart-track" aria-hidden="true"><span data-slot="funnel-chart-bar"></span></span>
              <span data-slot="funnel-chart-value"><b>{{ st.value }}</b><small>{{ st.of }}</small></span>
            </div>
          </li>
        }
      </ol>
      @if (state().overall) {
        <figcaption data-slot="funnel-chart-overall">
          {{ state().overall + ' of the first stage reach the last' }}
        </figcaption>
      }
    </figure>
  `,
})
export class FunnelChart {
  readonly data = input.required<ChartDatum[]>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-funnel-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFunnelChart({
    data: [] as ChartDatum[],
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="funnel-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'funnel-chart', controller: this.controller, agent: {'actions':{'highlight':'Light one stage by its index; -1 clears it.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
