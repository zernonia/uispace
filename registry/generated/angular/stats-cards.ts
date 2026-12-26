// Generated from registry/stats-cards/stats-cards.spec.mjs: edit the spec, then run `pnpm generate`.
// Stat cards whose numbers count up as they come into view, with a sparkline that draws itself and the change in a coloured pill.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createStatsCards, type StatCard } from '@uispace/core/blocks/stats-cards'

@Component({
  selector: 'us-stats-cards',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="stats-cards" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head"><h2>{{ state().heading }}</h2></header>
      }
      <ul data-slot="stats-cards-list">
        @for (c of state().items; track c.id) {
          <li data-slot="stats-cards-card" [style.--i]="c.index">
            <p data-slot="stats-cards-label">{{ c.label }}</p>
            <p data-slot="stats-cards-value">
              <span data-slot="sr-only">{{ c.final }}</span>
              <span aria-hidden="true">{{ c.text }}</span>
            </p>
            <p data-slot="stats-cards-delta" [attr.data-up]="c.up ? '' : undefined">
              <span aria-hidden="true">{{ c.delta }}</span>
              <span data-slot="sr-only">{{ c.deltaLabel }}</span>
            </p>
            <svg data-slot="stats-cards-spark" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
              <path data-slot="stats-cards-area" [attr.d]="c.area"></path>
              <path data-slot="stats-cards-line" [attr.d]="c.path"></path>
            </svg>
          </li>
        }
      </ul>
    </section>
  `,
})
export class StatsCards {
  readonly heading = input<string>()
  readonly items = input.required<StatCard[]>()

  /** The class on <us-stats-cards>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createStatsCards({
    heading: undefined,
    items: [] as StatCard[],
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="stats-cards"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'stats-cards', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
