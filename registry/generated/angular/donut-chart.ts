// Generated from registry/donut-chart/donut-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Segments that sweep in around a ring; point at one, or its legend entry, to lift it and see its share in the middle.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createDonutChart, type DonutDatum } from '@uispace/core/donut-chart'

@Component({
  selector: 'us-donut-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="donut-chart" data-us [attr.class]="hostClass()">
      <div data-slot="donut-chart-ring">
        <svg viewBox="0 0 100 100" role="img" [attr.aria-label]="state().summary">
          <circle data-slot="donut-chart-track" cx="50" cy="50" r="40"></circle>
          @for (seg of state().segments; track seg.id) {
            <circle data-slot="donut-chart-segment" role="presentation" cx="50" cy="50" r="40" [attr.stroke-dasharray]="seg.dash" [attr.stroke-dashoffset]="seg.offset" [attr.data-active]="seg.active ? '' : undefined" [attr.data-dim]="seg.dim ? '' : undefined" (pointerenter)="controller.focus(seg.id)" (pointerleave)="controller.focus(null)" [style.--seg-color]="seg.color"></circle>
          }
        </svg>
        <div data-slot="donut-chart-center" aria-hidden="true">
          <b>{{ state().center }}</b>
          <small>{{ state().caption }}</small>
        </div>
      </div>
      <ul data-slot="donut-chart-legend">
        @for (seg of state().segments; track seg.id) {
          <li>
            <button type="button" data-slot="donut-chart-key" [attr.data-dim]="seg.dim ? '' : undefined" (pointerenter)="controller.focus(seg.id)" (pointerleave)="controller.focus(null)" (focus)="controller.focus(seg.id)" (blur)="controller.focus(null)" [style.--seg-color]="seg.color">
              <i aria-hidden="true"></i>
              <span>{{ seg.label }}</span>
              <small>{{ seg.share }}</small>
            </button>
          </li>
        }
      </ul>
    </figure>
  `,
})
export class DonutChart {
  readonly data = input.required<DonutDatum[]>()
  readonly label = input<string>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-donut-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDonutChart({
    data: [] as DonutDatum[],
    label: undefined,
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="donut-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'donut-chart', controller: this.controller, agent: {'actions':{'focus':'Lift one segment and show its share: pass its id, or null to clear.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
