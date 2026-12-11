// Generated from registry/revenue-mix/revenue-mix.spec.mjs: edit the spec, then run `pnpm generate`.
// Revenue mix: switch the view and the pie, the monthly columns and the total all redraw.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createRevenueMix, type MixView } from '@uiverse/core/blocks/revenue-mix'
import { NumberTicker } from './number-ticker'
import { PillTabs } from './pill-tabs'
import { PieChart } from './pie-chart'
import { ColumnChart } from './column-chart'

@Component({
  selector: 'uv-revenue-mix',
  imports: [NgTemplateOutlet, NumberTicker, PillTabs, PieChart, ColumnChart],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="revenue-mix" data-block [attr.data-visible]="state().visible ? '' : undefined">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="revenue-mix-bar">
        <p>
          <small>Revenue this year</small>
          <b>
            <uv-number-ticker [value]="state().total" [format]="state().format"></uv-number-ticker>
          </b>
          <span data-slot="block-note">{{ state().lead }}</span>
        </p>
        <uv-pill-tabs [items]="state().tabs" [value]="state().viewId" (change)="controller.pick($event.item.id)"></uv-pill-tabs>
      </div>
      <div data-slot="revenue-mix-grid">
        <article data-slot="block-panel" data-panel="share">
          <header data-slot="block-panel-head"><h3>Share</h3></header>
          <uv-pie-chart [data]="state().slices"></uv-pie-chart>
        </article>
        <article data-slot="block-panel" data-panel="monthly">
          <header data-slot="block-panel-head"><h3>By month</h3></header>
          <uv-column-chart [series]="state().series" [data]="state().rows" [stacked]="true"></uv-column-chart>
        </article>
      </div>
    </section>
  `,
})
export class RevenueMix {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly views = input.required<MixView[]>()
  readonly current = input<string>()
  readonly viewChange = output<{ view: string }>()

  protected readonly controller = createRevenueMix({
    heading: undefined,
    subheading: undefined,
    views: [] as MixView[],
    current: undefined,
    onViewChange: (event) => this.viewChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setViews(this.views()))
    effect(() => this.controller.setCurrent(this.current()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="revenue-mix"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
