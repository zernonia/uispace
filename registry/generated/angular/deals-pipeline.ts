// Generated from registry/deals-pipeline/deals-pipeline.spec.mjs: edit the spec, then run `pnpm generate`.
// Deals by size and days open on a scatter, the biggest in a table, and an owner filter that narrows both.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createDealsPipeline, type Deal } from '@uispace/core/blocks/deals-pipeline'
import { NativeSelect } from './native-select'
import { ScatterChart } from './scatter-chart'
import { DataTable } from './data-table'

@Component({
  selector: 'us-deals-pipeline',
  imports: [NativeSelect, ScatterChart, DataTable],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="deals-pipeline" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="deals-pipeline-bar">
        <dl data-slot="block-figures">
          @for (f of state().figures; track f.id) {
            <div><dt>{{ f.label }}</dt><dd>{{ f.value }}</dd></div>
          }
        </dl>
        <us-native-select [options]="state().options" [value]="state().owner" (valueChange)="controller.filter($event.value)"></us-native-select>
      </div>
      <div data-slot="deals-pipeline-grid">
        <article data-slot="block-panel" data-panel="scatter">
          <header data-slot="block-panel-head"><h3>Value by days open</h3></header>
          <us-scatter-chart xLabel="Days open" yLabel="Value" [series]="state().series" [points]="state().points"></us-scatter-chart>
        </article>
        <article data-slot="block-panel" data-panel="top">
          <header data-slot="block-panel-head"><h3>Biggest deals</h3></header>
          <us-data-table [columns]="state().columns" [rows]="state().rows"></us-data-table>
        </article>
      </div>
    </section>
  `,
})
export class DealsPipeline {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly deals = input.required<Deal[]>()
  readonly currency = input<string>()
  readonly filter = output<{ owner: string }>()
  /** The class on <us-deals-pipeline>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDealsPipeline({
    heading: undefined,
    subheading: undefined,
    deals: [] as Deal[],
    currency: undefined,
    onFilter: (event) => this.filter.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setDeals(this.deals()))
    effect(() => this.controller.setCurrency(this.currency()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="deals-pipeline"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'deals-pipeline', controller: this.controller, agent: {'actions':{'filter':'Show one owner’s deals: pass the owner as on the filter.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
