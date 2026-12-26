// Generated from registry/radial-bar-chart/radial-bar-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Each value an arc on its own ring: the arcs sweep round as the chart appears and ease to new values; pointing at an entry lifts its ring and shows it in the middle.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createRadialBarChart, type RadialDatum } from '@uispace/core/radial-bar-chart'

@Component({
  selector: 'us-radial-bar-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="radial-bar-chart" data-us [attr.class]="hostClass()">
      <div data-slot="radial-bar-chart-plot" role="img" [attr.aria-label]="state().summary">
        <svg data-slot="radial-bar-chart-svg" viewBox="0 0 200 200" aria-hidden="true">
          @for (r of state().rings; track r.id) {
            <g data-slot="radial-bar-chart-ring" [attr.data-active]="r.active ? '' : undefined" [attr.data-dim]="r.dim ? '' : undefined" [style.--c]="r.color">
              <circle data-slot="radial-bar-chart-track" cx="100" cy="100" [attr.r]="r.r" [attr.stroke-width]="r.width" [attr.stroke-dasharray]="r.track"></circle>
              <circle data-slot="radial-bar-chart-arc" cx="100" cy="100" [attr.r]="r.r" [attr.stroke-width]="r.width" [attr.stroke-dasharray]="r.dash"></circle>
            </g>
          }
        </svg>
        <div data-slot="radial-bar-chart-center" aria-hidden="true">
          <b>{{ state().center }}</b>
          <small>{{ state().caption }}</small>
        </div>
      </div>
      <ul data-slot="radial-bar-chart-legend">
        @for (r of state().rings; track r.id) {
          <li>
            <button type="button" data-slot="radial-bar-chart-entry" [attr.data-active]="r.active ? '' : undefined" (pointerenter)="controller.highlight(r.id)" (pointerleave)="controller.highlight(null)" (focus)="controller.highlight(r.id)" (blur)="controller.highlight(null)" [style.--c]="r.color">
              <i aria-hidden="true"></i>
              <span>{{ r.label }}</span>
              <b>{{ r.value }}</b>
              <small>{{ r.share }}</small>
            </button>
          </li>
        }
      </ul>
    </figure>
  `,
})
export class RadialBarChart {
  readonly data = input.required<RadialDatum[]>()
  readonly max = input<number>()
  readonly label = input<string>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-radial-bar-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createRadialBarChart({
    data: [] as RadialDatum[],
    max: undefined,
    label: undefined,
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setMax(this.max()))
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="radial-bar-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'radial-bar-chart', controller: this.controller, agent: {'actions':{'highlight':'Lift one ring and show its value: pass its label, or null to clear.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
