// Generated from registry/stat-card/stat-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A stat card: a figure, its change against the last period coloured by whether up is good, and a sparkline that draws itself in.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createStatCard } from '@uispace/core/stat-card'

@Component({
  selector: 'us-stat-card',
  host: { style: 'display: contents' },
  template: `
    <article data-slot="stat-card" data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.data-tone]="state().tone" [attr.class]="hostClass()">
      <p data-slot="stat-card-label">{{ state().label }}</p>
      <p data-slot="stat-card-value">{{ state().display }}</p>
      <p data-slot="stat-card-delta" [attr.data-dir]="state().dir">
        <b aria-hidden="true">{{ state().delta }}</b>
        <span aria-hidden="true">{{ state().period }}</span>
        <span data-slot="sr-only">{{ state().deltaText }}</span>
      </p>
      <svg data-slot="stat-card-spark" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
        <path data-slot="stat-card-area" [attr.d]="state().area"></path>
        <path data-slot="stat-card-line" pathLength="1" [attr.d]="state().line"></path>
      </svg>
    </article>
  `,
})
export class StatCard {
  readonly label = input.required<string>()
  readonly value = input.required<number>()
  readonly previous = input<number>()
  readonly format = input<'number' | 'currency' | 'percent'>()
  readonly currency = input<string>()
  readonly points = input<number[]>()
  readonly better = input<'up' | 'down'>()
  readonly period = input<string>()

  /** The class on <us-stat-card>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createStatCard({
    label: undefined as unknown as string,
    value: undefined as unknown as number,
    previous: undefined,
    format: undefined,
    currency: undefined,
    points: undefined,
    better: undefined,
    period: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setPrevious(this.previous()))
    effect(() => this.controller.setFormat(this.format()))
    effect(() => this.controller.setCurrency(this.currency()))
    effect(() => this.controller.setPoints(this.points()))
    effect(() => this.controller.setBetter(this.better()))
    effect(() => this.controller.setPeriod(this.period()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="stat-card"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'stat-card', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
