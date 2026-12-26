// Generated from registry/spotlight/spotlight.spec.mjs: edit the spec, then run `pnpm generate`.
// A grid of cards a soft light follows across, lighting borders and surfaces as it passes.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createSpotlight, type SpotlightItem } from '@uispace/core/spotlight'

@Component({
  selector: 'us-spotlight',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="spotlight" data-us [attr.class]="hostClass()">
      @for (item of state().items; track item.id) {
        <article data-slot="spotlight-card">
          @if (item.icon) {
            <span data-slot="spotlight-icon" aria-hidden="true" [attr.data-hue]="item.hue === undefined ? undefined : ''" [style.--hue]="item.hue ?? 0">{{ item.icon ?? '' }}</span>
          }
          <h3 data-slot="spotlight-title">{{ item.title }}</h3>
          @if (item.body) {
            <p data-slot="spotlight-body">{{ item.body }}</p>
          }
        </article>
      }
    </div>
  `,
})
export class Spotlight {
  readonly items = input.required<SpotlightItem[]>()

  /** The class on <us-spotlight>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSpotlight({
    items: [] as SpotlightItem[],
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="spotlight"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'spotlight', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
