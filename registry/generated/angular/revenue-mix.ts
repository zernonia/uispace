// Generated from registry/revenue-mix/revenue-mix.spec.mjs: edit the spec, then run `pnpm generate`.
// Revenue mix: switch the view and the pie, the monthly columns and the total all redraw.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createRevenueMix, type MixView } from '@uispace/core/blocks/revenue-mix'
import { NumberTicker } from './number-ticker'
import { PillTabs } from './pill-tabs'
import { PieChart } from './pie-chart'
import { ColumnChart } from './column-chart'

@Component({
  selector: 'us-revenue-mix',
  imports: [NumberTicker, PillTabs, PieChart, ColumnChart],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="revenue-mix" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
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
            <us-number-ticker [value]="state().total" [format]="state().format"></us-number-ticker>
          </b>
          <span data-slot="block-note">{{ state().lead }}</span>
        </p>
        <us-pill-tabs [items]="state().tabs" [value]="state().viewId" (change)="controller.pick($event.item.id)"></us-pill-tabs>
      </div>
      <div data-slot="revenue-mix-grid">
        <article data-slot="block-panel" data-panel="share">
          <header data-slot="block-panel-head"><h3>Share</h3></header>
          <us-pie-chart [data]="state().slices"></us-pie-chart>
        </article>
        <article data-slot="block-panel" data-panel="monthly">
          <header data-slot="block-panel-head"><h3>By month</h3></header>
          <us-column-chart [series]="state().series" [data]="state().rows" [stacked]="true"></us-column-chart>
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
  /** The class on <us-revenue-mix>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="revenue-mix"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'revenue-mix', controller: this.controller, agent: {'actions':{'pick':'Switch the view: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
