// Generated from registry/quake-watch/quake-watch.spec.mjs: edit the spec, then run `pnpm generate`.
// A heatmap of where earthquakes cluster, on a globe, with a magnitude filter that thins the heat and the strongest of them listed beside it.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createQuakeWatch, type MapPoint } from '@uispace/maps/blocks/quake-watch'
import { ToggleGroup } from './toggle-group'
import { HeatmapMap } from './heatmap-map'
import { BarList } from './bar-list'

@Component({
  selector: 'us-quake-watch',
  imports: [ToggleGroup, HeatmapMap, BarList],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="quake-watch" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="quake-watch-bar">
        <us-toggle-group [items]="state().filters" [value]="state().filter" (valueChange)="controller.filter($event.value)"></us-toggle-group>
        <small>{{ state().count }}</small>
      </div>
      <div data-slot="quake-watch-grid">
        <article data-slot="block-panel" data-panel="map">
          <header data-slot="block-panel-head"><h3>Where the ground shook</h3></header>
          <us-heatmap-map [points]="state().points" [label]="state().label" [globe]="true" [format]="state().format"></us-heatmap-map>
        </article>
        <article data-slot="block-panel" data-panel="strongest">
          <header data-slot="block-panel-head"><h3>Strongest</h3></header>
          @if (state().strongestTitle) {
            <p data-slot="block-note">{{ state().strongestTitle }}</p>
          }
          <us-bar-list valueLabel="Magnitude" [data]="state().strongest" [limit]="6" [format]="state().format"></us-bar-list>
        </article>
      </div>
    </section>
  `,
})
export class QuakeWatch {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly points = input.required<MapPoint[]>()
  readonly label = input<string>()
  readonly thresholds = input<number[]>()
  readonly minimum = input<number>()
  readonly filter = output<{ minimum: number }>()
  /** The class on <us-quake-watch>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createQuakeWatch({
    heading: undefined,
    subheading: undefined,
    points: [] as MapPoint[],
    label: undefined,
    thresholds: undefined,
    minimum: undefined,
    onFilter: (event) => this.filter.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setPoints(this.points()))
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setThresholds(this.thresholds()))
    effect(() => this.controller.setMinimum(this.minimum()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="quake-watch"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'quake-watch', controller: this.controller, agent: {'actions':{'filter':'Keep earthquakes of at least a magnitude: pass it in a list, like [\'5\'].'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
