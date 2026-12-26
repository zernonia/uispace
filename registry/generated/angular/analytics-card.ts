// Generated from registry/analytics-card/analytics-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A compact card with one headline number and its change, over a small dot map of where it comes from.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createAnalyticsCard, type MapPoint, type GeoInput } from '@uispace/maps/blocks/analytics-card'
import { DotMap } from './dot-map'

@Component({
  selector: 'us-analytics-card',
  imports: [DotMap],
  host: { style: 'display: contents' },
  template: `
    <article data-slot="analytics-card" data-us [attr.class]="hostClass()">
      <header data-slot="analytics-card-head">
        <small>{{ state().label }}</small>
        <p>
          <b>{{ state().value }}</b>
          @if (state().delta) {
            <span data-slot="analytics-card-delta" [attr.data-dir]="state().dir">
              <span aria-hidden="true">{{ state().delta }}</span>
              <span data-slot="sr-only">{{ state().deltaText }}</span>
            </span>
          }
        </p>
        @if (state().period) {
          <small data-slot="analytics-card-period">vs {{ state().period }} · {{ state().places }}</small>
        }
      </header>
      <div data-slot="analytics-card-map">
        <us-dot-map [geo]="state().geo" [points]="state().points" [top]="0" [spacing]="11"></us-dot-map>
      </div>
    </article>
  `,
})
export class AnalyticsCard {
  readonly label = input<string>()
  readonly value = input.required<number>()
  readonly previous = input<number>()
  readonly period = input<string>()
  readonly geo = input.required<GeoInput>()
  readonly points = input.required<MapPoint[]>()

  /** The class on <us-analytics-card>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createAnalyticsCard({
    label: undefined,
    value: undefined as unknown as number,
    previous: undefined,
    period: undefined,
    geo: undefined as unknown as GeoInput,
    points: [] as MapPoint[],
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setPrevious(this.previous()))
    effect(() => this.controller.setPeriod(this.period()))
    effect(() => this.controller.setGeo(this.geo()))
    effect(() => this.controller.setPoints(this.points()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="analytics-card"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'analytics-card', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
