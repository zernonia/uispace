// Generated from registry/stats-counters/stats-counters.spec.mjs: edit the spec, then run `pnpm generate`.
// Big numbers that count up from zero when the section scrolls into view, each with a label.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createStatsCounters, type Stat } from '@uispace/core/blocks/stats-counters'

@Component({
  selector: 'us-stats-counters',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="stats-counters" data-block data-us [attr.class]="hostClass()">
      <header data-slot="block-head"><h2>{{ state().heading }}</h2><p>{{ state().subtitle }}</p></header>
      <dl data-slot="stats-counters-list">
        @for (s of state().items; track s.id) {
          <div data-slot="stats-counters-item">
            <dt>{{ s.label }}</dt>
            <dd>
              <span data-slot="sr-only">{{ s.final }}</span>
              <span aria-hidden="true">{{ s.text }}</span>
            </dd>
          </div>
        }
      </dl>
    </section>
  `,
})
export class StatsCounters {
  readonly heading = input<string>()
  readonly subtitle = input<string>()
  readonly items = input.required<Stat[]>()

  /** The class on <us-stats-counters>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createStatsCounters({
    heading: undefined,
    subtitle: undefined,
    items: [] as Stat[],
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="stats-counters"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'stats-counters', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
