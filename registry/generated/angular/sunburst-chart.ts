// Generated from registry/sunburst-chart/sunburst-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A hierarchy as rings that sweep open: pointing at a segment lights its path to the centre and shows its share, and a segment with children opens to fill the circle while the rest morph away.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createSunburstChart, type SunburstNode } from '@uispace/core/sunburst-chart'

@Component({
  selector: 'us-sunburst-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="sunburst-chart" data-us [attr.data-focused]="state().focused ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="sunburst-chart-plot" role="group" [attr.aria-label]="state().summary">
        <svg data-slot="sunburst-chart-svg" viewBox="0 0 200 200" aria-hidden="true" (pointerleave)="controller.highlight('')">
          @for (g of state().segments; track g.id) {
            <path data-slot="sunburst-chart-segment" aria-hidden="true" [attr.d]="g.d" [attr.data-depth]="g.depth" [attr.data-open]="g.open ? '' : undefined" [attr.data-lit]="g.lit ? '' : undefined" [attr.data-dim]="g.dim ? '' : undefined" (pointerenter)="controller.highlight(g.id)" (click)="controller.open(g.id)" [style.--c]="g.color"></path>
          }
        </svg>
        <button type="button" data-slot="sunburst-chart-center" [disabled]="!state().focused" (click)="controller.back()">
          @if (state().focused) {
            <span data-slot="sr-only">Back out of {{ state().crumbs }}: </span>
          }
          <small>{{ state().center.label }}</small>
          <b>{{ state().center.value }}</b>
          @if (state().center.share) {
            <span>{{ state().center.share }}</span>
          }
        </button>
      </div>
      <div data-slot="sunburst-chart-side">
        <p data-slot="sunburst-chart-crumbs" aria-live="polite">{{ state().crumbs }}</p>
        <ul data-slot="sunburst-chart-legend">
          @for (l of state().legend; track l.id) {
            <li>
              <button type="button" data-slot="sunburst-chart-entry" [attr.data-lit]="l.lit ? '' : undefined" [attr.aria-disabled]="l.open ? undefined : 'true'" (pointerenter)="controller.highlight(l.id)" (pointerleave)="controller.highlight('')" (focus)="controller.highlight(l.id)" (blur)="controller.highlight('')" (click)="controller.open(l.id)" [style.--c]="l.color">
                <i aria-hidden="true"></i>
                <span>{{ l.label }}</span>
                <b>{{ l.share }}</b>
              </button>
            </li>
          }
        </ul>
      </div>
    </figure>
  `,
})
export class SunburstChart {
  readonly data = input.required<SunburstNode[]>()
  readonly label = input<string>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-sunburst-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSunburstChart({
    data: [] as SunburstNode[],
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
      const el = host.querySelector<HTMLElement>('[data-slot="sunburst-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'sunburst-chart', controller: this.controller, agent: {'actions':{'highlight':'Light a segment’s path: pass its id, or \'\' to clear.','open':'Open a segment that has children: pass its id.','back':'Go one level back out.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
